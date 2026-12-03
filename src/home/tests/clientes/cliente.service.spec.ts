import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import { ClienteService } from "@modules/clientes/application/services/cliente.service";
import {
  StatusCliente,
  TipoDocumentoCliente,
} from "@modules/clientes/domain/models/cliente.entity";
import type { ClienteRepository } from "@modules/clientes/domain/repositories/cliente.repository";
import { BadRequestException, ConflictException } from "@nestjs/common";
import type { Mocked } from "jest-mock";
import { umCliente } from "../builders/cliente.builder";

const makeRepository = (): Mocked<ClienteRepository> => ({
  save: jest.fn(),
  findById: jest.fn(),
  findByDocumento: jest.fn(),
  findManyPaginated: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
  findContatos: jest.fn().mockResolvedValue([]),
  replaceContatos: jest.fn(),
});

describe("ClienteService", () => {
  beforeEach(() => jest.clearAllMocks());

  it("cria cliente sem acesso normalizando documento e contato", async () => {
    const repository = makeRepository();
    const service = new ClienteService(repository);
    repository.findByDocumento.mockResolvedValue(null);
    repository.save.mockResolvedValue(umCliente().build());

    const result = await service.create({
      tipoDocumento: TipoDocumentoCliente.CPF,
      documentoIdentificacao: "529.982.247-25",
      nome: "  Maria Silva ",
      telefone: "(45) 99999-9999",
      email: " MARIA@EXAMPLE.COM ",

    });

    expect(repository.save).toHaveBeenCalledWith(
      expect.objectContaining({
        documentoIdentificacao: "52998224725",
        nome: "Maria Silva",
        telefone: "45999999999",
        email: "maria@example.com",
        status: StatusCliente.ATIVO,
      }),
    );
    expect(result.cliente).toEqual(umCliente()
        .withDataCadastro(result.cliente.dataCadastro)
        .withDataAtualizacao(result.cliente.dataAtualizacao)
        .build());
  });

  it("rejeita CPF inválido", async () => {
    const service = new ClienteService(makeRepository());
    await expect(
      service.create({
        tipoDocumento: TipoDocumentoCliente.CPF,
        documentoIdentificacao: "11111111111",
        nome: "Maria",
        telefone: "45999999999",

      }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it("rejeita documento duplicado", async () => {
    const repository = makeRepository();
    const service = new ClienteService(repository);
    repository.findByDocumento.mockResolvedValue(umCliente().build());
    await expect(
      service.create({
        tipoDocumento: TipoDocumentoCliente.CPF,
        documentoIdentificacao: "52998224725",
        nome: "Maria",
        telefone: "45999999999",

      }),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it("desativa somente o cadastro comercial", async () => {
    const repository = makeRepository();
    const service = new ClienteService(repository);
    repository.findById.mockResolvedValue(
      umCliente().withStatus(StatusCliente.INATIVO).build(),
    );

    repository.update.mockResolvedValue(umCliente().withStatus(StatusCliente.INATIVO).build());
    const result = await service.deactivate("1");

    expect(repository.update).toHaveBeenCalledWith(1n, { status: StatusCliente.INATIVO });
    expect(result.status).toBe(StatusCliente.INATIVO);
  });
});
