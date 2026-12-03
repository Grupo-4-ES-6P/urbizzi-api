import {
  ClienteEntity,
  type ClienteEntityProps,
  type ContatoComercial,
  type StatusCliente,
  type TipoDocumentoCliente,
} from "../models/cliente.entity";

export interface EnderecoCliente {
  cep: string | null;
  logradouro: string | null;
  numero: string | null;
  complemento: string | null;
  bairro: string | null;
  cidade: string | null;
  uf: string | null;
  pais: string | null;
}

/** Nos with*, undefined mantém o valor atual e null limpa. */
export class ClienteBuilder {
  private readonly props: ClienteEntityProps;

  constructor(
    tipoDocumento: TipoDocumentoCliente,
    documentoIdentificacao: string,
  ) {
    this.props = { tipoDocumento, documentoIdentificacao };
  }

  static from(cliente: ClienteEntity): ClienteBuilder {
    const builder = new ClienteBuilder(
      cliente.tipoDocumento,
      cliente.documentoIdentificacao,
    );
    Object.assign(builder.props, cliente);
    return builder;
  }

  withTipoDocumento(tipoDocumento?: TipoDocumentoCliente): this {
    return this.set("tipoDocumento", tipoDocumento);
  }
  withDocumentoIdentificacao(documento?: string): this {
    return this.set("documentoIdentificacao", documento);
  }
  withNome(nome?: string | null): this {
    return this.set("nome", nome);
  }
  withRazaoSocial(razaoSocial?: string | null): this {
    return this.set("razaoSocial", razaoSocial);
  }
  withNomeFantasia(nomeFantasia?: string | null): this {
    return this.set("nomeFantasia", nomeFantasia);
  }
  withTelefone(telefone?: string | null): this {
    return this.set("telefone", telefone);
  }
  withCelular(celular?: string | null): this {
    return this.set("celular", celular);
  }
  withEmail(email?: string | null): this {
    return this.set("email", email);
  }
  withOrigem(origem?: string | null): this {
    return this.set("origem", origem);
  }
  withRg(rg?: string | null): this {
    return this.set("rg", rg);
  }
  withDataNascimento(dataNascimento?: string | null): this {
    return this.set("dataNascimento", dataNascimento);
  }
  withEstadoCivil(estadoCivil?: string | null): this {
    return this.set("estadoCivil", estadoCivil);
  }
  withProfissao(profissao?: string | null): this {
    return this.set("profissao", profissao);
  }
  withResponsavel(responsavel?: string | null): this {
    return this.set("responsavel", responsavel);
  }
  withImovelInteresseId(imovelInteresseId?: string | null): this {
    return this.set("imovelInteresseId", imovelInteresseId);
  }
  withEndereco(endereco?: EnderecoCliente): this {
    if (!endereco) return this;
    this.props.enderecoCep = endereco.cep;
    this.props.enderecoLogradouro = endereco.logradouro;
    this.props.enderecoNumero = endereco.numero;
    this.props.enderecoComplemento = endereco.complemento;
    this.props.enderecoBairro = endereco.bairro;
    this.props.enderecoCidade = endereco.cidade;
    this.props.enderecoUf = endereco.uf;
    this.props.enderecoPais = endereco.pais;
    return this;
  }
  withStatus(status?: StatusCliente): this {
    return this.set("status", status);
  }
  withContatos(contatos?: ContatoComercial[]): this {
    return this.set("contatos", contatos);
  }

  build(): ClienteEntity {
    return new ClienteEntity({ ...this.props });
  }

  private set<K extends keyof ClienteEntityProps>(
    campo: K,
    valor: ClienteEntityProps[K] | undefined,
  ): this {
    if (valor !== undefined) this.props[campo] = valor;
    return this;
  }
}
