import { Lote, type LoteProps } from "../model/lote.entity";

/** Nos with*, undefined mantém o valor atual e null limpa. */
export class LoteBuilder {
    private props: Partial<LoteProps> = { detalhes: {} };

    constructor(id?: bigint) {
        this.props.id = id;
    }

    static from(lote: Lote): LoteBuilder {
        const builder = new LoteBuilder(lote.id);
        builder.props = { ...lote };
        return builder;
    }

    withMatricula(matricula?: string | null): LoteBuilder {
        return this.set("matricula", matricula);
    }
    withTipo(tipo?: string): LoteBuilder {
        return this.set("tipo", tipo);
    }
    withAreaQuadrada(areaQuadrada?: number | null): LoteBuilder {
        return this.set("areaQuadrada", areaQuadrada);
    }
    withValor(valor?: number | null): LoteBuilder {
        return this.set("valor", valor);
    }
    withEstado(estado?: string): LoteBuilder {
        return this.set("estado", estado);
    }
    withInformacoesComplementares(informacoes?: string | null): LoteBuilder {
        return this.set("informacoesComplementares", informacoes);
    }
    withLatitude(latitude?: number | null): LoteBuilder {
        return this.set("latitude", latitude);
    }
    withLongitude(longitude?: number | null): LoteBuilder {
        return this.set("longitude", longitude);
    }
    withPublicado(publicado?: boolean): LoteBuilder {
        return this.set("publicado", publicado);
    }
    withIdQuadra(idQuadra?: bigint | null): LoteBuilder {
        return this.set("idQuadra", idQuadra);
    }
    withIdLogradouro(idLogradouro?: bigint | null): LoteBuilder {
        return this.set("idLogradouro", idLogradouro);
    }
    withIdAnexo(idAnexo?: bigint | null): LoteBuilder {
        return this.set("idAnexo", idAnexo);
    }
    withDetalhes(detalhes?: Record<string, unknown> | null): LoteBuilder {
        return this.set("detalhes", detalhes === null ? {} : detalhes);
    }
    withCreatedAt(createdAt: Date): LoteBuilder {
        this.props.createdAt = createdAt;
        return this;
    }
    withUpdatedAt(updatedAt: Date): LoteBuilder {
        this.props.updatedAt = updatedAt;
        return this;
    }
    build(): Lote {
        return new Lote({ ...this.props } as LoteProps);
    }

    static restore(props?: LoteProps | null): Lote | null {
        return props ? new Lote(props) : null;
    }

    private set<K extends keyof LoteProps>(campo: K, valor: LoteProps[K] | undefined): LoteBuilder {
        if (valor !== undefined) this.props[campo] = valor;
        return this;
    }
}
