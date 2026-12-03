import {
  PropostaEntity,
  type PropostaEntityProps,
} from "@modules/proposta/domain/models/proposta.entity";

export class PropostaBuilder {
  private readonly props: PropostaEntityProps = {
    idProposta: 1,
    valor: "125000.50",
    condicoes: "À vista",
    observacoes: null,
    versao: 1,
    status: "em análise",
    justificativa: null,
    prazoResposta: null,
    dataCriacao: new Date("2026-09-30T12:00:00.000Z"),
    dataVenda: null,
    dataCancelamento: null,
    idLote: 2,
    idUsuario: 3,
    idCliente: 4,
  };

  withIdProposta(idProposta: number): this {
    this.props.idProposta = idProposta;
    return this;
  }

  withCodigo(codigo: string | null): this {
    this.props.codigo = codigo;
    return this;
  }

  withValor(valor: string): this {
    this.props.valor = valor;
    return this;
  }

  withCondicoes(condicoes: string): this {
    this.props.condicoes = condicoes;
    return this;
  }

  withVersao(versao: number): this {
    this.props.versao = versao;
    return this;
  }

  withStatus(status: string): this {
    this.props.status = status;
    return this;
  }

  build(): PropostaEntity {
    return new PropostaEntity({ ...this.props });
  }
}

export const umaProposta = () => new PropostaBuilder();
