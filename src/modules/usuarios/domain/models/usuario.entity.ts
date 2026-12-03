import { Perfil } from "@modules/permissoes/domain/permissoes.catalogo";

export enum StatusUsuario {
  PENDENTE_ATIVACAO = "PENDENTE_ATIVACAO",
  ATIVO = "ATIVO",
  INATIVO = "INATIVO",
}

export interface UsuarioProps {
  id?: bigint;
  name: string;
  email: string;
  password: string;
  permissions: string[];
  status?: StatusUsuario | `${StatusUsuario}`;
  anexoId?: bigint | null;
  perfil?: Perfil | `${Perfil}`;
  ultimoAcesso?: Date | null;
  trocarSenha?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Usuario {
  private _id?: bigint;
  private _name?: string;
  private _email?: string;
  private _password?: string; // sempre armazenado como hash
  private _permissions?: string[];
  private _status?: StatusUsuario;
  private _anexoId?: bigint | null;
  private _perfil?: Perfil;
  private _ultimoAcesso?: Date | null;
  private _trocarSenha?: boolean;
  private readonly _createdAt?: Date;
  private _updatedAt?: Date;

  constructor(date?: Date) {
    this._createdAt = date ?? new Date();
  }

  // getters...
  get id() {
    return this._id ?? BigInt(0);
  }
  get name() {
    return this._name ?? '';
  }
  get email() {
    return this._email ?? '';
  }
  get password() {
    return this._password ?? '';
  }
  get permissions() {
    return this._permissions ?? [];
  }
  get status() {
    return this._status ?? StatusUsuario.INATIVO;
  }
  // null = sem anexo (FK opcional)
  get anexoId() {
    return this._anexoId ?? null;
  }
  get perfil() {
    return this._perfil ?? Perfil.CORRETOR;
  }
  get ultimoAcesso() {
    return this._ultimoAcesso ?? null;
  }
  get trocarSenha() {
    return this._trocarSenha ?? false;
  }
  get dateCreated() {
    return this._createdAt;
  }
  get dateUpdated() {
    return this._updatedAt ?? new Date();
  }

  //setters
  set id(id: bigint) {
    if (this._id !== undefined) {
      throw new Error("id alredy defined lmao");
    } 
    this._id = id;
  }
  set name(name: string) {
    this._name = name;
  }
  set email(email: string) {
    this._email = email;
  }
  set password(password: string) {
    this._password = password;
  }
  set permissions(permissions: string[]) {
    this._permissions = permissions;
  }
  set status(status: StatusUsuario) {
    this._status = status;
  }
  set anexoId(anexoId: bigint | null) {
    this._anexoId = anexoId;
  }
  set perfil(perfil: Perfil) {
    this._perfil = perfil;
  }
  set ultimoAcesso(ultimoAcesso: Date | null) {
    this._ultimoAcesso = ultimoAcesso;
  }
  set trocarSenha(trocarSenha: boolean) {
    this._trocarSenha = trocarSenha;
  }
  set dateUpdated(dateUpdated: Date) {
    this._updatedAt = dateUpdated;
  }

}
