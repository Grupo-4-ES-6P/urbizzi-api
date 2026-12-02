import { Perfil } from "@modules/permissoes/domain/permissoes.catalogo";
import {
    Usuario,
    StatusUsuario,
    UsuarioProps
} from "../models/usuario.entity";

export class UsuarioBuilder {
    private props: Partial<UsuarioProps> = {status: StatusUsuario.PENDENTE_ATIVACAO, perfil: Perfil.CORRETOR}

    constructor (id?: bigint) {
        this.props.id = id;
    }

    static from(usuario: Usuario): UsuarioBuilder {
        return new UsuarioBuilder(usuario.id)
            .withName(usuario.name)
            .withEmail(usuario.email)
            .withPassword(usuario.password)
            .withPermissions(usuario.permissions)
            .withStatus(usuario.status)
            .withAnexoId(usuario.anexoId)
            .withPerfil(usuario.perfil)
            .withUltimoAcesso(usuario.ultimoAcesso)
            .withTrocarSenha(usuario.trocarSenha)
            .withCreatedAt(usuario.dateCreated)
            .withUpdatedAt(usuario.dateUpdated);
    }

    // builders (padrão fluente)...
    withName(name: string): UsuarioBuilder {
        this.props.name = name;
        return this;
    }
    withEmail(email: string): UsuarioBuilder {
        this.props.email = email;
        return this;
    }
    withPassword(password: string): UsuarioBuilder {
        this.props.password = password;
        return this;
    }
    withPermissions(permissions: string[]): UsuarioBuilder {
        this.props.permissions = permissions;
        return this;
    }
    withStatus(status: StatusUsuario | string): UsuarioBuilder {
        switch(status) {
            case "PENDENTE_ATIVACAO":
                this.props.status = StatusUsuario.PENDENTE_ATIVACAO;
                break;
            case "ATIVO":
                this.props.status = StatusUsuario.ATIVO;
                break;
            default:
                this.props.status = StatusUsuario.INATIVO;
        }
        return this;
    }
    withAnexoId(anexoId?: bigint | null): UsuarioBuilder {
        this.props.anexoId = anexoId ?? null;
        return this;
    }
    withPerfil(perfil?: Perfil | string): UsuarioBuilder {
        if (perfil && Object.values(Perfil).includes(perfil as Perfil)) {
            this.props.perfil = perfil as Perfil;
        }
        return this;
    }
    withTrocarSenha(trocarSenha?: boolean): UsuarioBuilder {
        this.props.trocarSenha = trocarSenha ?? false;
        return this;
    }
    withUltimoAcesso(ultimoAcesso?: Date | null): UsuarioBuilder {
        this.props.ultimoAcesso = ultimoAcesso ?? null;
        return this;
    }
    withCreatedAt(createdAt?: Date): UsuarioBuilder {
        this.props.createdAt = createdAt;
        return this;
    }
    withUpdatedAt(updated_at?: Date): UsuarioBuilder {
        this.props.updatedAt = updated_at;
        return this;
    }
    build(): Usuario {
        const props = this.props;
        const usuario = new Usuario(props.createdAt);

        if (props.id !== undefined) usuario.id = props.id;
        usuario.name = props.name ?? "";
        usuario.email = props.email ?? "";
        usuario.password = props.password ?? "";
        usuario.permissions = props.permissions ?? [];
        usuario.status = props.status as StatusUsuario;
        usuario.perfil = props.perfil as Perfil;
        usuario.anexoId = props.anexoId ?? null;
        usuario.ultimoAcesso = props.ultimoAcesso ?? null;
        usuario.trocarSenha = props.trocarSenha ?? false;
        if (props.updatedAt) usuario.dateUpdated = props.updatedAt;

        return usuario;
    }

    static restore(props?: UsuarioProps): Usuario | null {
    if (!props) return null;
    const user = new UsuarioBuilder(props.id)
        .withName(props.name)
        .withEmail(props.email)
        .withPassword(props.password)
        .withPermissions(props.permissions)
        .withStatus(props.status!)
        .withAnexoId(props.anexoId)
        .withPerfil(props.perfil)
        .withUltimoAcesso(props.ultimoAcesso)
        .withTrocarSenha(props.trocarSenha)
        .withCreatedAt(props.createdAt)
        .withUpdatedAt(props.updatedAt)
        .build();
    return user;
  }
}
