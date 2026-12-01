import { AdministradorEntity } from "@modules/administrador/domain/models/administrador.entity";

export class AdministradorBuilder {
  private id: bigint | undefined = 1n;
  private nome = "Administrador Teste";
  private email = "admin@quadras.com";
  private cnpj = "12345678000199";
  private idEndereco = 10n;
  private idUsuario: bigint | null = null;

  comId(id: bigint | undefined): this {
    this.id = id;
    return this;
  }

  comNome(nome: string): this {
    this.nome = nome;
    return this;
  }

  comEmail(email: string): this {
    this.email = email;
    return this;
  }

  comCnpj(cnpj: string): this {
    this.cnpj = cnpj;
    return this;
  }

  comEndereco(idEndereco: bigint): this {
    this.idEndereco = idEndereco;
    return this;
  }

  comUsuario(idUsuario: bigint | null): this {
    this.idUsuario = idUsuario;
    return this;
  }

  build(): AdministradorEntity {
    return new AdministradorEntity({
      id: this.id,
      nome: this.nome,
      email: this.email,
      cnpj: this.cnpj,
      idEndereco: this.idEndereco,
      idUsuario: this.idUsuario,
    });
  }
}

export const umAdministrador = () => new AdministradorBuilder();
