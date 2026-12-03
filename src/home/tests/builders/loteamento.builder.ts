import {
  LoteamentoEntity,
  type LoteamentoEntityProps,
} from "@modules/loteamento/domain/models/loteamento.entity";

export class LoteamentoBuilder {
  private readonly props: LoteamentoEntityProps = {
    idLoteamento: 1,
    nome: "Jardim Azul",
    descricao: "Novo bairro",
    situacao: "ativo",
    publicado: false,
    idBairro: 2,
  };

  withIdLoteamento(idLoteamento: number): this {
    this.props.idLoteamento = idLoteamento;
    return this;
  }

  withNome(nome: string): this {
    this.props.nome = nome;
    return this;
  }

  withDescricao(descricao: string): this {
    this.props.descricao = descricao;
    return this;
  }

  withSituacao(situacao: string): this {
    this.props.situacao = situacao;
    return this;
  }

  withPublicado(publicado: boolean): this {
    this.props.publicado = publicado;
    return this;
  }

  withIdBairro(idBairro: number | null): this {
    this.props.idBairro = idBairro;
    return this;
  }

  build(): LoteamentoEntity {
    return new LoteamentoEntity({ ...this.props });
  }
}

export const umLoteamento = () => new LoteamentoBuilder();
