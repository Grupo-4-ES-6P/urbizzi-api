import { UsuarioBuilder } from "@modules/usuarios/domain/models/usuario.builder";

describe("UsuarioBuilder", () => {
  it("deve montar usuário novo com valores padrão", () => {
    const usuario = new UsuarioBuilder()
      .comEmail("joao@quadras.com")
      .comSenhaHash("hash")
      .build();

    expect(usuario.id).toBeUndefined();
    expect(usuario.email).toBe("joao@quadras.com");
    expect(usuario.password).toBe("hash");
    expect(usuario.jogadorId).toBeUndefined();
    expect(usuario.administradorId).toBeUndefined();
    expect(usuario.permissions).toEqual([]);
  });

  it("deve copiar um usuário existente e alterar só o que for pedido", () => {
    const original = new UsuarioBuilder()
      .comId(5n)
      .comEmail("antigo@quadras.com")
      .comSenhaHash("hash")
      .comJogadorId(9n)
      .comPermissoes(["ADMIN"])
      .build();

    const alterado = UsuarioBuilder.aPartirDe(original)
      .comEmail("novo@quadras.com")
      .build();

    expect(alterado.id).toBe(5n);
    expect(alterado.email).toBe("novo@quadras.com");
    expect(alterado.password).toBe("hash");
    expect(alterado.jogadorId).toBe(9n);
    expect(alterado.permissions).toEqual(["ADMIN"]);
    expect(original.email).toBe("antigo@quadras.com");
  });

  it("deve falhar sem email", () => {
    expect(() => new UsuarioBuilder().comSenhaHash("hash").build()).toThrow(
      "Usuário precisa de email.",
    );
  });

  it("deve falhar sem senha", () => {
    expect(() =>
      new UsuarioBuilder().comEmail("joao@quadras.com").build(),
    ).toThrow("Usuário precisa de senha.");
  });
});
