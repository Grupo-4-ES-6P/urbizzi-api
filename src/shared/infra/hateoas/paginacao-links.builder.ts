export interface PaginacaoLinks {
  self: string;
  first: string;
  last: string;
  next?: string;
  prev?: string;
}

export class PaginacaoLinksBuilder {
  private page = 1;
  private perPage = 10;
  private totalPages = 0;
  private readonly filtros = new Map<string, string>();

  private constructor(private readonly basePath: string) {}

  static para(basePath: string): PaginacaoLinksBuilder {
    return new PaginacaoLinksBuilder(basePath);
  }

  naPagina(page: number): this {
    this.page = page;
    return this;
  }

  comItensPorPagina(perPage: number): this {
    this.perPage = perPage;
    return this;
  }

  comTotalDePaginas(totalPages: number): this {
    this.totalPages = totalPages;
    return this;
  }

  comFiltros(filtros: object): this {
    for (const [chave, valor] of Object.entries(filtros)) {
      if (typeof valor === "string" && valor.length > 0) {
        this.filtros.set(chave, valor);
      }
    }
    return this;
  }

  build(): PaginacaoLinks {
    const lastPage = this.totalPages > 0 ? this.totalPages : 1;

    const links: PaginacaoLinks = {
      self: this.linkDaPagina(this.page),
      first: this.linkDaPagina(1),
      last: this.linkDaPagina(lastPage),
    };

    if (this.page > 1) {
      links.prev = this.linkDaPagina(this.page - 1);
    }

    if (this.page < lastPage) {
      links.next = this.linkDaPagina(this.page + 1);
    }

    return links;
  }

  private linkDaPagina(page: number): string {
    const params = new URLSearchParams();

    params.set("page", page.toString());
    params.set("perPage", this.perPage.toString());

    for (const [chave, valor] of this.filtros) {
      params.set(chave, valor);
    }

    return `${this.basePath}?${params.toString()}`;
  }
}
