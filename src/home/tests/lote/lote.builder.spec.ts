import { describe, expect, it } from "@jest/globals";
import { LoteBuilder } from "@modules/lote/domain/builder/lote.builder";

const lote = () =>
  new LoteBuilder(1n)
    .withMatricula("M-1")
    .withTipo("terreno")
    .withEstado("disponivel")
    .withPublicado(true)
    .withValor(90000)
    .withIdAnexo(5n)
    .withDetalhes({ codigo: "10" })
    .withCreatedAt(new Date("2026-01-01T00:00:00Z"))
    .build();

describe("LoteBuilder", () => {
  it("cria com os padrões da entidade para o que não foi informado", () => {
    const novo = new LoteBuilder()
      .withTipo("terreno")
      .withEstado("rascunho")
      .withPublicado(false)
      .withValor(undefined)
      .build();

    expect(novo.valor).toBeNull();
    expect(novo.idQuadra).toBeNull();
    expect(novo.detalhes).toEqual({});
  });

  it("from mantém campos com undefined e limpa com null", () => {
    const atual = lote();

    const alterado = LoteBuilder.from(atual)
      .withValor(undefined)
      .withIdAnexo(null)
      .withEstado("vendido")
      .build();

    expect(alterado.id).toBe(1n);
    expect(alterado.valor).toBe(90000);
    expect(alterado.idAnexo).toBeNull();
    expect(alterado.estado).toBe("vendido");
    expect(alterado.createdAt).toEqual(atual.createdAt);
  });

  it("detalhes null vira objeto vazio e undefined mantém", () => {
    const atual = lote();

    expect(LoteBuilder.from(atual).withDetalhes(undefined).build().detalhes).toEqual({ codigo: "10" });
    expect(LoteBuilder.from(atual).withDetalhes(null).build().detalhes).toEqual({});
  });
});
