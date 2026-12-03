import { BadRequestException } from "@nestjs/common";
import type {
  AtualizarPropostaInput,
  NovaPropostaInput,
} from "../../domain/repositories/proposta.repository";

// limite do integer no Postgres
const ID_MAXIMO = 2147483647;

export function parseIdProposta(value: string | number): number {
  const text = String(value);
  if (!/^\d+$/.test(text))
    throw new BadRequestException("Identificador inválido.");
  const id = Number(text);
  if (!Number.isSafeInteger(id) || id < 1 || id > ID_MAXIMO) {
    throw new BadRequestException("Identificador inválido.");
  }
  return id;
}

function decimal(value: string): string {
  const normalized = value?.trim();
  if (!normalized || !/^\d+(?:\.\d+)?$/.test(normalized)) {
    throw new BadRequestException("Valor da proposta inválido.");
  }
  return normalized;
}

function textoObrigatorio(field: string) {
  return (value: string): string => {
    const normalized = value?.trim();
    if (!normalized)
      throw new BadRequestException(`${field} não pode estar vazio.`);
    return normalized;
  };
}

function textoOpcional(value: string | null): string | null {
  return value == null ? null : value.trim();
}

function dataOpcional(value: string | null): Date | null {
  if (value == null) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime()))
    throw new BadRequestException("Prazo de resposta inválido.");
  return date;
}

/** Nos with*, undefined não altera o campo. */
export class PropostaInputBuilder {
  private readonly input: AtualizarPropostaInput = {};
  private idUsuario?: number;

  withValor(valor?: string): this {
    return this.set("valor", valor, decimal);
  }
  withCondicoes(condicoes?: string): this {
    return this.set("condicoes", condicoes, textoObrigatorio("Condições"));
  }
  withObservacoes(observacoes?: string | null): this {
    return this.set("observacoes", observacoes, textoOpcional);
  }
  withStatus(status?: string): this {
    return this.set("status", status, textoObrigatorio("Status"));
  }
  withJustificativa(justificativa?: string | null): this {
    return this.set("justificativa", justificativa, textoOpcional);
  }
  withPrazoResposta(prazoResposta?: string | null): this {
    return this.set("prazoResposta", prazoResposta, dataOpcional);
  }
  withIdLote(idLote?: number): this {
    return this.set("idLote", idLote, parseIdProposta);
  }
  withIdCliente(idCliente?: number): this {
    return this.set("idCliente", idCliente, parseIdProposta);
  }
  withCodigo(codigo?: string | null): this {
    return this.set("codigo", codigo, textoOpcional);
  }
  withDetalhes(detalhes?: Record<string, unknown>): this {
    return this.set("detalhes", detalhes, (d) => d);
  }
  withIdUsuario(idUsuario: string): this {
    this.idUsuario = parseIdProposta(idUsuario);
    return this;
  }

  buildAtualizacao(): AtualizarPropostaInput {
    return { ...this.input };
  }

  buildNova(): NovaPropostaInput {
    const { valor, condicoes, status, idLote, idCliente } = this.input;
    if (
      valor === undefined ||
      condicoes === undefined ||
      status === undefined ||
      idLote === undefined ||
      idCliente === undefined ||
      this.idUsuario === undefined
    ) {
      throw new BadRequestException("Proposta sem campos obrigatórios.");
    }

    return {
      observacoes: null,
      justificativa: null,
      prazoResposta: null,
      codigo: null,
      detalhes: {},
      ...this.input,
      valor,
      condicoes,
      status,
      idLote,
      idCliente,
      idUsuario: this.idUsuario,
    };
  }

  private set<K extends keyof AtualizarPropostaInput, V>(
    campo: K,
    valor: V | undefined,
    normalizar: (valor: V) => AtualizarPropostaInput[K],
  ): this {
    if (valor !== undefined) this.input[campo] = normalizar(valor);
    return this;
  }
}
