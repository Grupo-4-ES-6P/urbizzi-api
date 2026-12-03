import type { TabelaRegistro } from "../infra/schemas/registros.schema";

type Linha = TabelaRegistro["$inferSelect"];
type NovoRegistro = TabelaRegistro["$inferInsert"];
type CamposEditaveis = Partial<Omit<Linha, "id" | "createdAt" | "updatedAt">>;

const opcionalBigInt = (valor: number | null) => (valor === null ? null : BigInt(valor));

/** Nos with*, undefined não altera o campo e null apaga. */
export class RegistroValoresBuilder {
  private readonly valores: CamposEditaveis = {};

  withCodigo(codigo?: string | null): this {
    return this.set("codigo", codigo, (c) => c?.trim() || null);
  }
  withIdLote(idLote?: number | null): this {
    return this.set("idLote", idLote, opcionalBigInt);
  }
  withIdCliente(idCliente?: number | null): this {
    return this.set("idCliente", idCliente, opcionalBigInt);
  }
  withStatus(status?: string | null): this {
    return this.set("status", status, (s) => s);
  }
  withData(data?: string | null): this {
    return this.set("data", data, (d) => (d ? new Date(d) : null));
  }
  withValor(valor?: number | null): this {
    return this.set("valor", valor, (v) => v);
  }
  withDetalhes(detalhes?: Record<string, unknown>): this {
    return this.set("detalhes", detalhes, (d) => d);
  }

  buildNovo(): NovoRegistro {
    return {
      codigo: null,
      idLote: null,
      idCliente: null,
      status: null,
      data: null,
      valor: null,
      detalhes: {},
      ...this.valores,
    };
  }

  buildAtualizacao(): Partial<Linha> {
    return { ...this.valores, updatedAt: new Date() };
  }

  private set<K extends keyof CamposEditaveis, V>(
    campo: K,
    valor: V | undefined,
    normalizar: (valor: V) => CamposEditaveis[K],
  ): this {
    if (valor !== undefined) this.valores[campo] = normalizar(valor);
    return this;
  }
}
