import { Perfil } from "@modules/permissoes/domain/permissoes.catalogo";
import {
    UsuarioAuthEntity,
    UsuarioAuthEntityProps
} from "../models/usuario-auth.entity";

export class UsuarioAuthBuilder {
    private readonly props: Partial<UsuarioAuthEntityProps> = { perfil: Perfil.CORRETOR }

    constructor(id: bigint) {
        this.props.id = id;
    }

    withName(name: string): this {
        this.props.name = name;
        return this;
    }
    withEmail(email: string): this {
        this.props.email = email;
        return this;
    }
    withHashPassword(hashPassword: string): this {
        this.props.senhaHash = hashPassword;
        return this;
    }
    withAnexoId(anexoId: bigint | null): this {
        this.props.anexoId = anexoId;
        return this;
    }
    withPermissions(permissions: string[] | null): this {
        this.props.permissoes = permissions;
        return this;
    }
    withStatus(status: string): this {
        this.props.status = status;
        return this;
    }
    withPerfil(perfil: string): this {
        this.props.perfil = perfil as Perfil;
        return this;
    }
    withTrocarSenha(trocarSenha: boolean): this {
        this.props.trocarSenha = trocarSenha;
        return this;
    }
    build(): UsuarioAuthEntity {
        return new UsuarioAuthEntity(this.props as UsuarioAuthEntityProps);
    }

    static restore(props?: UsuarioAuthEntityProps | null): UsuarioAuthEntity | null {
        if (!props) return null;
        return new UsuarioAuthBuilder(props.id)
            .withName(props.name)
            .withEmail(props.email)
            .withHashPassword(props.senhaHash)
            .withAnexoId(props.anexoId)
            .withPermissions(props.permissoes)
            .withStatus(props.status)
            .withPerfil(props.perfil ?? Perfil.CORRETOR)
            .withTrocarSenha(props.trocarSenha ?? false)
            .build();
    }

}
