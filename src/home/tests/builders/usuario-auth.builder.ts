import { UsuarioAuthEntity } from "@modules/auth/domain/models/usuario-auth.entity";

export class UsuarioAuthBuilder {
  private id = 1n;
  private email = "admin@quadras.com";
  private senhaHash = "senha-hash";
  private idJogador: bigint | null = null;
  private idAdministrador: bigint | null = 7n;
  private permissoes: string[] | string | null = ["ADMIN", "FINANCEIRO"];

  comId(id: bigint): this {
    this.id = id;
    return this;
  }

  comEmail(email: string): this {
    this.email = email;
    return this;
  }

  comSenhaHash(senhaHash: string): this {
    this.senhaHash = senhaHash;
    return this;
  }

  comJogador(idJogador: bigint | null): this {
    this.idJogador = idJogador;
    return this;
  }

  comAdministrador(idAdministrador: bigint | null): this {
    this.idAdministrador = idAdministrador;
    return this;
  }

  // string simula o legado c/ vírgula
  comPermissoes(permissoes: string[] | string | null): this {
    this.permissoes = permissoes;
    return this;
  }

  build(): UsuarioAuthEntity {
    return new UsuarioAuthEntity({
      id: this.id,
      email: this.email,
      senhaHash: this.senhaHash,
      idJogador: this.idJogador,
      idAdministrador: this.idAdministrador,
      permissoes: this.permissoes as string[] | null,
    });
  }
}

export const umUsuarioAuth = () => new UsuarioAuthBuilder();
