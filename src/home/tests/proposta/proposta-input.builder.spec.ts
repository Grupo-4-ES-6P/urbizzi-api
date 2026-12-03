import { describe, expect, it } from "@jest/globals";
import {
  PropostaInputBuilder,
  parseIdProposta,
} from "@modules/proposta/application/builders/proposta-input.builder";
import { BadRequestException } from "@nestjs/common";

const completa = () =>
  new PropostaInputBuilder()
    .withValor(" 1000.50 ")
    .withCondicoes(" À vista ")
    .withStatus(" em análise ")
    .withIdLote(2)
    .withIdCliente(4)
    .withIdUsuario("3");

describe("PropostaInputBuilder", () => {
  it("monta proposta nova normalizando e com padrões nos opcionais", () => {
    expect(completa().buildNova()).toEqual({
      valor: "1000.50",
      condicoes: "À vista",
      status: "em análise",
      observacoes: null,
      justificativa: null,
      prazoResposta: null,
      codigo: null,
      detalhes: {},
      idLote: 2,
      idCliente: 4,
      idUsuario: 3,
    });
  });

  it("na atualização só leva os campos informados", () => {
    const input = new PropostaInputBuilder()
      .withValor(undefined)
      .withCondicoes(" Parcelado ")
      .withObservacoes(null)
      .buildAtualizacao();

    expect(input).toEqual({ condicoes: "Parcelado", observacoes: null });
  });

  it("converte o prazo em data e rejeita data inválida", () => {
    const { prazoResposta } = completa()
      .withPrazoResposta("2026-12-10T12:00:00Z")
      .buildNova();

    expect(prazoResposta).toEqual(new Date("2026-12-10T12:00:00Z"));
    expect(() => completa().withPrazoResposta("amanhã")).toThrow(
      BadRequestException,
    );
  });

  it("rejeita valor, texto obrigatório e id inválidos", () => {
    expect(() => new PropostaInputBuilder().withValor("abc")).toThrow(
      "Valor da proposta inválido.",
    );
    expect(() => new PropostaInputBuilder().withCondicoes("  ")).toThrow(
      "Condições não pode estar vazio.",
    );
    expect(() => new PropostaInputBuilder().withIdLote(0)).toThrow(
      "Identificador inválido.",
    );
  });

  it("exige os campos obrigatórios na proposta nova", () => {
    expect(() =>
      new PropostaInputBuilder().withValor("10").buildNova(),
    ).toThrow("Proposta sem campos obrigatórios.");
  });

  it("valida o id contra o limite do integer", () => {
    expect(parseIdProposta("2147483647")).toBe(2147483647);
    expect(() => parseIdProposta("2147483648")).toThrow(BadRequestException);
  });
});
