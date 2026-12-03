import { UsuarioAuthBuilder } from "@modules/auth/domain/builder/usuario-auth.builder";
import { UsuarioAuthEntity } from "@modules/auth/domain/models/usuario-auth.entity";
import { Perfil } from "@modules/permissoes/domain/permissoes.catalogo";

describe("UsuarioAuthBuilder", () => {
  it("deve devolver uma instância real com os padrões da entidade", () => {
    const usuario = new UsuarioAuthBuilder(1n)
      .withName("Ana")
      .withEmail("ana@urbizzi.com")
      .withHashPassword("hash")
      .withAnexoId(null)
      .withPermissions(null)
      .build();

    expect(usuario).toBeInstanceOf(UsuarioAuthEntity);
    expect(usuario.status).toBe("ATIVO");
    expect(usuario.perfil).toBe(Perfil.CORRETOR);
    expect(usuario.trocarSenha).toBe(false);
  });

  it("restore preserva trocarSenha e devolve null sem dados", () => {
    const usuario = UsuarioAuthBuilder.restore({
      id: 2n,
      name: "Bia",
      email: "bia@urbizzi.com",
      senhaHash: "hash",
      anexoId: null,
      permissoes: [],
      status: "ATIVO",
      trocarSenha: true,
    });

    expect(usuario?.trocarSenha).toBe(true);
    expect(usuario?.perfil).toBe(Perfil.CORRETOR);
    expect(UsuarioAuthBuilder.restore(null)).toBeNull();
  });
});
