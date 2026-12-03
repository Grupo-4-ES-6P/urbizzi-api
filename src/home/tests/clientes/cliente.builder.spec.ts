import { describe, expect, it } from "@jest/globals";
import { ClienteBuilder } from "@modules/clientes/domain/builder/cliente.builder";
import {
  StatusCliente,
  TipoDocumentoCliente,
} from "@modules/clientes/domain/models/cliente.entity";
import { umCliente } from "../builders/cliente.builder";

const endereco = {
  cep: "85800000",
  logradouro: "Rua A",
  numero: "10",
  complemento: null,
  bairro: "Centro",
  cidade: "Cascavel",
  uf: "PR",
  pais: "Brasil",
};

describe("ClienteBuilder (domínio)", () => {
  it("cria cliente novo com padrões da entidade", () => {
    const cliente = new ClienteBuilder(TipoDocumentoCliente.CPF, "52998224725")
      .withNome("Maria")
      .build();

    expect(cliente.nome).toBe("Maria");
    expect(cliente.razaoSocial).toBeNull();
    expect(cliente.status).toBe(StatusCliente.ATIVO);
    expect(cliente.contatos).toEqual([]);
  });

  it("from mantém campos com undefined e limpa com null", () => {
    const atual = umCliente().withCelular("45998124477").build();

    const cliente = ClienteBuilder.from(atual)
      .withNome(undefined)
      .withTelefone(null)
      .withEmail("novo@x.com")
      .build();

    expect(cliente.id).toBe(atual.id);
    expect(cliente.nome).toBe("Maria Silva");
    expect(cliente.celular).toBe("45998124477");
    expect(cliente.telefone).toBeNull();
    expect(cliente.email).toBe("novo@x.com");
  });

  it("aplica endereço completo só quando informado", () => {
    const comEndereco = new ClienteBuilder(TipoDocumentoCliente.CPF, "1")
      .withEndereco(endereco)
      .build();
    const mantido = ClienteBuilder.from(comEndereco)
      .withEndereco(undefined)
      .build();

    expect(comEndereco.enderecoCidade).toBe("Cascavel");
    expect(comEndereco.enderecoComplemento).toBeNull();
    expect(mantido.enderecoCidade).toBe("Cascavel");
  });

  it("from anexa contatos mantendo os demais campos", () => {
    const atual = umCliente().build();
    const contato = {
      data: "2026-11-20",
      canal: "WhatsApp",
      responsavel: "Arthur",
      imovelId: null,
      assunto: "Primeiro contato",
      resultado: "novo" as const,
    };

    const cliente = ClienteBuilder.from(atual).withContatos([contato]).build();

    expect(cliente.contatos).toEqual([contato]);
    expect(cliente.nome).toBe(atual.nome);
    expect(atual.contatos).toEqual([]);
  });

  it("build pode ser chamado em etapas sem afetar a entidade anterior", () => {
    const builder = new ClienteBuilder(TipoDocumentoCliente.CPF, "1").withNome(
      "A",
    );
    const primeira = builder.build();
    const segunda = builder.withNome("B").build();

    expect(primeira.nome).toBe("A");
    expect(segunda.nome).toBe("B");
  });
});
