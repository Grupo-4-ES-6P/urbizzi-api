import { Perfil } from "@modules/permissoes/domain/permissoes.catalogo";
import { UsuarioBuilder } from "@modules/usuarios/domain/builder/usuario.builder";
import {
  StatusUsuario,
  Usuario,
} from "@modules/usuarios/domain/models/usuario.entity";

describe("UsuarioBuilder", () => {
  it("deve devolver uma instância real de Usuario", () => {
    const usuario = new UsuarioBuilder()
      .withName("Ana")
      .withEmail("ana@urbizzi.com")
      .withPassword("hash")
      .build();

    expect(usuario).toBeInstanceOf(Usuario);
    expect(usuario.dateCreated).toBeInstanceOf(Date);
  });

  it("deve aplicar status e perfil padrão", () => {
    const usuario = new UsuarioBuilder().withName("Ana").build();

    expect(usuario.status).toBe(StatusUsuario.PENDENTE_ATIVACAO);
    expect(usuario.perfil).toBe(Perfil.CORRETOR);
  });

  it("deve manter anexoId nulo quando não informado", () => {
    const usuario = new UsuarioBuilder().withName("Ana").build();

    expect(usuario.anexoId).toBeNull();
  });

  it("deve restaurar usuário do banco preservando datas e anexo nulo", () => {
    const createdAt = new Date("2026-01-10T10:00:00Z");
    const updatedAt = new Date("2026-02-10T10:00:00Z");

    const usuario = UsuarioBuilder.restore({
      id: 3n,
      name: "Ana",
      email: "ana@urbizzi.com",
      password: "hash",
      permissions: ["CLIENTE_VISUALIZAR"],
      status: "ATIVO",
      perfil: Perfil.ADMINISTRADOR,
      anexoId: null,
      createdAt,
      updatedAt,
    })!;

    expect(usuario).toBeInstanceOf(Usuario);
    expect(usuario.id).toBe(3n);
    expect(usuario.status).toBe(StatusUsuario.ATIVO);
    expect(usuario.anexoId).toBeNull();
    expect(usuario.dateCreated).toBe(createdAt);
    expect(usuario.dateUpdated).toBe(updatedAt);
  });

  it("deve copiar um usuário com from() e alterar só o que for pedido", () => {
    const ultimoAcesso = new Date("2026-03-01T08:00:00Z");
    const original = UsuarioBuilder.restore({
      id: 5n,
      name: "Ana",
      email: "ana@urbizzi.com",
      password: "hash",
      permissions: ["CLIENTE_VISUALIZAR"],
      status: "ATIVO",
      perfil: Perfil.ADMINISTRADOR,
      anexoId: 9n,
      ultimoAcesso,
    })!;

    const alterado = UsuarioBuilder.from(original).withName("Ana Paula").build();

    expect(alterado.id).toBe(5n);
    expect(alterado.name).toBe("Ana Paula");
    expect(alterado.email).toBe("ana@urbizzi.com");
    expect(alterado.perfil).toBe(Perfil.ADMINISTRADOR);
    expect(alterado.anexoId).toBe(9n);
    expect(alterado.ultimoAcesso).toBe(ultimoAcesso);
    expect(original.name).toBe("Ana");
  });
});
