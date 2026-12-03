import type { Email } from "./email.service";

const APP_URL_PADRAO = "http://localhost:8080";

export class EmailBuilder {
  private para?: string;
  private assunto?: string;
  private readonly blocos: string[] = [];
  private readonly appUrl: string;

  constructor(appUrl?: string | null) {
    this.appUrl = (appUrl || APP_URL_PADRAO).replace(/\/$/, "");
  }

  withPara(para: string): this {
    this.para = para;
    return this;
  }

  withAssunto(assunto: string): this {
    this.assunto = `${assunto} — Urbizzi`;
    return this;
  }

  withSaudacao(nome: string): this {
    this.blocos.push(`Olá, ${nome}.`);
    return this;
  }

  withParagrafo(texto: string): this {
    this.blocos.push(texto);
    return this;
  }

  /** Rótulo e URL na mesma linha; ignora caminho vazio. */
  withLink(rotulo: string, caminho?: string | null): this {
    if (caminho) this.blocos.push(`${rotulo} ${this.url(caminho)}`);
    return this;
  }

  /** Texto e, na linha de baixo, a URL. */
  withLinkAbaixo(texto: string, caminho: string): this {
    this.blocos.push(`${texto}\n${this.url(caminho)}`);
    return this;
  }

  build(): Email {
    if (!this.para || !this.assunto || this.blocos.length === 0) {
      throw new Error("E-mail precisa de destinatário, assunto e corpo.");
    }

    return {
      para: this.para,
      assunto: this.assunto,
      texto: this.blocos.join("\n\n"),
    };
  }

  private url(caminho: string): string {
    return `${this.appUrl}${caminho}`;
  }
}
