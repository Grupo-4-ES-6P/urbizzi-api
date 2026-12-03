import {
  UsuarioAuthEntity,
  type UsuarioAuthEntityProps,
} from "@modules/auth/domain/models/usuario-auth.entity";
import type { Perfil } from "@modules/permissoes/domain/permissoes.catalogo";

export class UsuarioAuthFixtureBuilder {
  private readonly props: UsuarioAuthEntityProps = {
    id: 1n,
    name: "Ana Admin",
    email: "admin@urbizzi.com",
    senhaHash: "senha-hash",
    anexoId: null,
    permissoes: [],
    status: "ATIVO",
  };

  withId(id: bigint): this {
    this.props.id = id;
    return this;
  }

  withName(name: string): this {
    this.props.name = name;
    return this;
  }

  withEmail(email: string): this {
    this.props.email = email;
    return this;
  }

  withSenhaHash(senhaHash: string): this {
    this.props.senhaHash = senhaHash;
    return this;
  }

  withPermissoes(permissoes: string[] | null): this {
    this.props.permissoes = permissoes;
    return this;
  }

  withStatus(status: string): this {
    this.props.status = status;
    return this;
  }

  withPerfil(perfil: Perfil): this {
    this.props.perfil = perfil;
    return this;
  }

  build(): UsuarioAuthEntity {
    return new UsuarioAuthEntity({ ...this.props });
  }
}

export const umUsuarioAuth = () => new UsuarioAuthFixtureBuilder();
