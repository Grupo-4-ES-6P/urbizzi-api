import type { Destino, Evento } from "./notificacao.service";

type Id = bigint | string | number;

export class NotificacaoBuilder {
  private titulo?: string;
  private mensagem?: string;
  private link: string | null = null;
  private readonly destino: Destino = {};
  private readonly referencia: Id[];

  constructor(
    private readonly tipo: string,
    ...referencia: Id[]
  ) {
    this.referencia = referencia;
  }

  withTitulo(titulo: string): this {
    this.titulo = titulo;
    return this;
  }

  withMensagem(mensagem: string): this {
    this.mensagem = mensagem;
    return this;
  }

  withLink(link?: string | null): this {
    this.link = link ?? null;
    return this;
  }

  withUsuarios(...usuarios: Id[]): this {
    this.destino.usuarios = [...(this.destino.usuarios ?? []), ...usuarios];
    return this;
  }

  withPermissao(permissao: string): this {
    this.destino.permissao = permissao;
    return this;
  }

  withExceto(autor?: Id | null): this {
    if (autor != null) this.destino.exceto = autor;
    return this;
  }

  build(): { evento: Evento; destino: Destino } {
    if (!this.titulo || !this.mensagem) {
      throw new Error(`Notificação ${this.tipo} sem título ou mensagem.`);
    }
    if (!this.destino.permissao && !this.destino.usuarios?.length) {
      throw new Error(`Notificação ${this.tipo} sem destinatário.`);
    }
    if (this.referencia.length === 0) {
      throw new Error(`Notificação ${this.tipo} sem referência para a chave.`);
    }

    return {
      evento: {
        tipo: this.tipo,
        titulo: this.titulo,
        mensagem: this.mensagem,
        link: this.link,
        // chave evita aviso duplicado no banco
        chave: `${this.tipo.replaceAll("_", "-")}:${this.referencia.join(":")}`,
      },
      destino: { ...this.destino },
    };
  }
}
