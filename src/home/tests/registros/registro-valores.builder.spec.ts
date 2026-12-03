import { describe, expect, it } from "@jest/globals";
import { RegistroValoresBuilder } from "@modules/registros/application/registro-valores.builder";

describe("RegistroValoresBuilder", () => {
  it("monta registro novo com padrões e conversões", () => {
    const valores = new RegistroValoresBuilder()
      .withCodigo(" VD-1 ")
      .withIdLote(3)
      .withData("2026-11-20T10:00:00Z")
      .buildNovo();

    expect(valores).toEqual({
      codigo: "VD-1",
      idLote: 3n,
      idCliente: null,
      status: null,
      data: new Date("2026-11-20T10:00:00Z"),
      valor: null,
      detalhes: {},
    });
  });

  it("na atualização ignora ausentes, apaga com null e marca updatedAt", () => {
    const valores = new RegistroValoresBuilder()
      .withCodigo(undefined)
      .withIdCliente(null)
      .withData("")
      .withValor(500)
      .buildAtualizacao();

    expect(valores).toEqual({
      idCliente: null,
      data: null,
      valor: 500,
      updatedAt: expect.any(Date),
    });
    expect(valores).not.toHaveProperty("codigo");
  });

  it("transforma código vazio em null", () => {
    expect(new RegistroValoresBuilder().withCodigo("  ").buildNovo().codigo).toBeNull();
  });
});
