import { describe, expect, it } from "@jest/globals";
import { NotificacaoBuilder } from "@modules/notificacoes/application/notificacao.builder";

const base = (tipo: string, ...ref: (string | number)[]) =>
  new NotificacaoBuilder(tipo, ...ref)
    .withTitulo("Título")
    .withMensagem("Mensagem")
    .withUsuarios(1);

describe("NotificacaoBuilder", () => {
  it.each([
    [["reserva_expirada", 5], "reserva-expirada:5"],
    [["reserva_vencendo", 5], "reserva-vencendo:5"],
    [["proposta_pendente", 7, 1], "proposta-pendente:7:1"],
    [["proposta_aprovada", 7], "proposta-aprovada:7"],
    [["interesse", "12"], "interesse:12"],
  ] as const)("gera a chave %j como %s", ([tipo, ...ref], chave) => {
    expect(base(tipo, ...ref).build().evento.chave).toBe(chave);
  });

  it("monta evento e destino com todos os campos", () => {
    const { evento, destino } = new NotificacaoBuilder(
      "proposta_pendente",
      7,
      1,
    )
      .withTitulo("Proposta aguardando análise")
      .withMensagem("Precisa de aprovação.")
      .withLink("/propostas/7")
      .withPermissao("APROVAR_PROPOSTA")
      .withUsuarios(3)
      .withExceto("1")
      .build();

    expect(evento).toEqual({
      tipo: "proposta_pendente",
      titulo: "Proposta aguardando análise",
      mensagem: "Precisa de aprovação.",
      link: "/propostas/7",
      chave: "proposta-pendente:7:1",
    });
    expect(destino).toEqual({
      permissao: "APROVAR_PROPOSTA",
      usuarios: [3],
      exceto: "1",
    });
  });

  it("usa link nulo e ignora exceto vazio", () => {
    const { evento, destino } = base("interesse", 1)
      .withExceto(undefined)
      .build();

    expect(evento.link).toBeNull();
    expect(destino).not.toHaveProperty("exceto");
  });

  it("acumula usuários em chamadas seguidas", () => {
    const { destino } = base("interesse", 1).withUsuarios(2, 3).build();

    expect(destino.usuarios).toEqual([1, 2, 3]);
  });

  it("rejeita notificação sem título, destinatário ou referência", () => {
    expect(() =>
      new NotificacaoBuilder("interesse", 1)
        .withMensagem("M")
        .withUsuarios(1)
        .build(),
    ).toThrow("sem título");
    expect(() =>
      new NotificacaoBuilder("interesse", 1)
        .withTitulo("T")
        .withMensagem("M")
        .build(),
    ).toThrow("sem destinatário");
    expect(() =>
      new NotificacaoBuilder("interesse")
        .withTitulo("T")
        .withMensagem("M")
        .withUsuarios(1)
        .build(),
    ).toThrow("sem referência");
  });
});
