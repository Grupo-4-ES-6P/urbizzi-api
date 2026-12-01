import { PaginacaoLinksBuilder } from "@shared/infra/hateoas/paginacao-links.builder";

describe("PaginacaoLinksBuilder", () => {
  it("deve gerar prev e next numa página do meio", () => {
    const links = PaginacaoLinksBuilder.para("/administradores")
      .naPagina(2)
      .comItensPorPagina(10)
      .comTotalDePaginas(3)
      .build();

    expect(links).toEqual({
      self: "/administradores?page=2&perPage=10",
      first: "/administradores?page=1&perPage=10",
      last: "/administradores?page=3&perPage=10",
      prev: "/administradores?page=1&perPage=10",
      next: "/administradores?page=3&perPage=10",
    });
  });

  it("não deve gerar prev nem next quando houver uma página só", () => {
    const links = PaginacaoLinksBuilder.para("/administradores")
      .naPagina(1)
      .comTotalDePaginas(1)
      .build();

    expect(links.prev).toBeUndefined();
    expect(links.next).toBeUndefined();
  });

  it("deve apontar last para a página 1 quando não houver resultados", () => {
    const links = PaginacaoLinksBuilder.para("/administradores")
      .comTotalDePaginas(0)
      .build();

    expect(links.last).toBe("/administradores?page=1&perPage=10");
    expect(links.next).toBeUndefined();
  });

  it("deve incluir apenas filtros preenchidos na query string", () => {
    const links = PaginacaoLinksBuilder.para("/administradores")
      .comTotalDePaginas(1)
      .comFiltros({ nome: "Adm", email: undefined, cnpj: "" })
      .build();

    expect(links.self).toBe("/administradores?page=1&perPage=10&nome=Adm");
  });
});
