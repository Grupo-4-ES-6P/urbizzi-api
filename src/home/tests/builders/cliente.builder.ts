import {
  ClienteEntity,
  type ClienteEntityProps,
  type StatusCliente,
  TipoDocumentoCliente,
} from "@modules/clientes/domain/models/cliente.entity";

export class ClienteFixtureBuilder {
  private readonly props: ClienteEntityProps = {
    id: 1n,
    tipoDocumento: TipoDocumentoCliente.CPF,
    documentoIdentificacao: "52998224725",
    nome: "Maria Silva",
    telefone: "45999999999",
  };

  withId(id: bigint): this {
    this.props.id = id;
    return this;
  }

  withTelefone(telefone: string | null): this {
    this.props.telefone = telefone;
    return this;
  }

  withCelular(celular: string | null): this {
    this.props.celular = celular;
    return this;
  }

  withEmail(email: string | null): this {
    this.props.email = email;
    return this;
  }

  withRg(rg: string | null): this {
    this.props.rg = rg;
    return this;
  }

  withEnderecoCidade(enderecoCidade: string | null): this {
    this.props.enderecoCidade = enderecoCidade;
    return this;
  }

  withStatus(status: StatusCliente): this {
    this.props.status = status;
    return this;
  }

  withDataCadastro(dataCadastro: Date): this {
    this.props.dataCadastro = dataCadastro;
    return this;
  }

  withDataAtualizacao(dataAtualizacao: Date): this {
    this.props.dataAtualizacao = dataAtualizacao;
    return this;
  }

  build(): ClienteEntity {
    return new ClienteEntity({ ...this.props });
  }
}

export const umCliente = () => new ClienteFixtureBuilder();
