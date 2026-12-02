import { Perfil } from "@modules/permissoes/domain/permissoes.catalogo";
import {
    UsuarioAuthEntity,
    UsuarioAuthEntityProps
} from "../models/usuario-auth.entity";

export class UsuarioAuthBuilder {
    private props: Partial<UsuarioAuthEntityProps> = { perfil: Perfil.CORRETOR }

    constructor(id: bigint) {
        this.props.id = id;
    }

    withName(name: string): UsuarioAuthBuilder {
        this.props.name = name;
        return this;
    }
    withEmail(email: string): UsuarioAuthBuilder {
        this.props.email = email;
        return this;
    }
    withHashPassword(hashPassword: string): UsuarioAuthBuilder {
        this.props.senhaHash = hashPassword;
        return this;
    }
    withAnexoId(anexoId: bigint | null): UsuarioAuthBuilder {
        this.props.anexoId = anexoId;
        return this;
    }
    withPermissions(permissions: string[] | null): UsuarioAuthBuilder {
        this.props.permissoes = permissions;
        return this;
    }
    withStatus(status: string): UsuarioAuthBuilder {
        this.props.status = status;
        return this;
    }
    withPerfil(perfil: string): UsuarioAuthBuilder {
        this.props.perfil = perfil as Perfil;
        return this;
    }
    withTrocarSenha(trocarSenha: boolean): UsuarioAuthBuilder {
        this.props.trocarSenha = trocarSenha;
        return this;
    }
    build(): UsuarioAuthEntity {
        return new UsuarioAuthEntity(this.props as UsuarioAuthEntityProps);
    }

    restore(props: UsuarioAuthEntityProps): UsuarioAuthEntity {
        return new UsuarioAuthBuilder(props.id)
            .withName(props.name)
            .withEmail(props.email)
            .withHashPassword(props.senhaHash)
            .withAnexoId(props.anexoId)
            .withPermissions(props.permissoes)
            .withStatus(props.status)
            .withPerfil(props.perfil ?? Perfil.CORRETOR)
            .build();
    }

}
