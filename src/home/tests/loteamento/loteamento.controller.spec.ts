import { LoteamentoService } from "@modules/loteamento/application/services/loteamento.service";
import { CAMPOS_DETALHES } from "@modules/loteamento/domain/models/loteamento.entity";
import { LoteamentoController } from "@modules/loteamento/infra/controllers/loteamento.controller";
import { umLoteamento } from "../builders/loteamento.builder";

const loteamento = umLoteamento()
  .withNome("Jardim")
  .withDescricao("Residencial")
  .withPublicado(true)
  .build();

describe("LoteamentoController", () => {
  it("delega o CRUD e retorna os campos do DER e de cadastro", async () => {
    const service = {
      save: jest.fn().mockResolvedValue(loteamento),
      findById: jest.fn().mockResolvedValue(loteamento),
      findMany: jest.fn().mockResolvedValue([loteamento]),
      updateById: jest.fn().mockResolvedValue(loteamento),
      removeById: jest.fn().mockResolvedValue(undefined),
    } as unknown as jest.Mocked<LoteamentoService>;
    const controller = new LoteamentoController(service);
    const input = {
      nome: "Jardim",
      descricao: "Residencial",
      situacao: "ativo",
      publicado: true,
      idBairro: 2,
    };
    const detalhesVazios = Object.fromEntries(CAMPOS_DETALHES.map((campo) => [campo, null]));
    const expected = { idLoteamento: 1, ...input, ...detalhesVazios };
    await expect(controller.save(input)).resolves.toEqual(expected);
    await expect(controller.findById("1")).resolves.toEqual(expected);
    await expect(controller.findMany()).resolves.toEqual([expected]);
    await expect(controller.update("1", { publicado: true })).resolves.toEqual(
      expected,
    );
    await expect(controller.remove("1")).resolves.toBeUndefined();
    expect(service.removeById).toHaveBeenCalledWith("1");
  });
});
