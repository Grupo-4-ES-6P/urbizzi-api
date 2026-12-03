import { describe, expect, it } from "@jest/globals";
import { EmailBuilder } from "@shared/infra/email/email.builder";

describe("EmailBuilder", () => {
  it("monta o e-mail de redefinição de senha no mesmo formato", () => {
    const email = new EmailBuilder("http://app/")
      .withPara("ana@urbizzi.com")
      .withAssunto("Redefinição de senha")
      .withSaudacao("Ana")
      .withLinkAbaixo(
        "Para criar uma nova senha, acesse:",
        "/redefinir-senha?token=abc",
      )
      .withParagrafo("O link vale por 1 hora.")
      .build();

    expect(email).toEqual({
      para: "ana@urbizzi.com",
      assunto: "Redefinição de senha — Urbizzi",
      texto:
        "Olá, Ana.\n\nPara criar uma nova senha, acesse:\nhttp://app/redefinir-senha?token=abc\n\nO link vale por 1 hora.",
    });
  });

  it("coloca o link na mesma linha e ignora link vazio", () => {
    const comLink = new EmailBuilder("http://app")
      .withPara("a@x.com")
      .withAssunto("T")
      .withSaudacao("A")
      .withParagrafo("M")
      .withLink("Abrir:", "/propostas/1")
      .build();
    const semLink = new EmailBuilder("http://app")
      .withPara("a@x.com")
      .withAssunto("T")
      .withSaudacao("A")
      .withParagrafo("M")
      .withLink("Abrir:", null)
      .build();

    expect(comLink.texto).toBe("Olá, A.\n\nM\n\nAbrir: http://app/propostas/1");
    expect(semLink.texto).toBe("Olá, A.\n\nM");
  });

  it("usa a URL padrão quando APP_URL não vem", () => {
    const email = new EmailBuilder(undefined)
      .withPara("a@x.com")
      .withAssunto("T")
      .withLink("Abrir:", "/x")
      .build();

    expect(email.texto).toBe("Abrir: http://localhost:8080/x");
  });

  it("rejeita e-mail sem destinatário, assunto ou corpo", () => {
    expect(() =>
      new EmailBuilder().withAssunto("T").withParagrafo("M").build(),
    ).toThrow();
    expect(() =>
      new EmailBuilder().withPara("a@x.com").withParagrafo("M").build(),
    ).toThrow();
    expect(() =>
      new EmailBuilder().withPara("a@x.com").withAssunto("T").build(),
    ).toThrow();
  });
});
