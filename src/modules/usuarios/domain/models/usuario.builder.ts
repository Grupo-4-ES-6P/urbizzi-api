import { Usuario } from "./usuario.entity";

export class UsuarioBuilder {
  private id?: bigint;
  private email?: string;
  private senhaHash?: string;
  private jogadorId: bigint | null = null;
  private administradorId: bigint | null = null;
  private permissoes: string[] = [];

  static aPartirDe(usuario: Usuario): UsuarioBuilder {
    return new UsuarioBuilder()
      .comId(usuario.id)
      .comEmail(usuario.email)
      .comSenhaHash(usuario.password)
      .comJogadorId(usuario.jogadorId ?? null)
      .comAdministradorId(usuario.administradorId ?? null)
      .comPermissoes(usuario.permissions);
  }

  comId(id: bigint | undefined): this {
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

  comJogadorId(jogadorId: bigint | null): this {
    this.jogadorId = jogadorId;
    return this;
  }

  comAdministradorId(administradorId: bigint | null): this {
    this.administradorId = administradorId;
    return this;
  }

  comPermissoes(permissoes: string[]): this {
    this.permissoes = permissoes;
    return this;
  }

  build(): Usuario {
    if (!this.email) {
      throw new Error("Usuário precisa de email.");
    }

    if (!this.senhaHash) {
      throw new Error("Usuário precisa de senha.");
    }

    return Usuario.restore({
      id: this.id,
      email: this.email,
      password: this.senhaHash,
      jogadorId: this.jogadorId,
      administradorId: this.administradorId,
      permissions: this.permissoes,
    })!;
  }
}
