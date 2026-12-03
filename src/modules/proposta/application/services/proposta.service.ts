import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import type { PropostaEntity } from "../../domain/models/proposta.entity";
import {
  PROPOSTA_REPOSITORY,
  type PropostaRepository,
} from "../../domain/repositories/proposta.repository";
import {
  PropostaInputBuilder,
  parseIdProposta,
} from "../builders/proposta-input.builder";
import type { CreatePropostaDto } from "../dto/create-proposta.dto";
import type { UpdatePropostaDto } from "../dto/update-proposta.dto";

@Injectable()
export class PropostaService {
  constructor(
    @Inject(PROPOSTA_REPOSITORY)
    private readonly repository: PropostaRepository,
  ) {}

  async save(
    data: CreatePropostaDto,
    usuarioId: string,
  ): Promise<PropostaEntity> {
    return this.repository.save(
      this.preencher(data).withIdUsuario(usuarioId).buildNova(),
    );
  }

  async findById(id: string): Promise<PropostaEntity> {
    const proposta = await this.repository.findById(parseIdProposta(id));
    if (!proposta) throw new NotFoundException("Proposta não encontrada.");
    return proposta;
  }

  findMany(): Promise<PropostaEntity[]> {
    return this.repository.findMany();
  }

  async updateById(
    id: string,
    data: UpdatePropostaDto,
  ): Promise<PropostaEntity> {
    const parsedId = parseIdProposta(id);
    const existente = await this.repository.findById(parsedId);
    if (!existente) throw new NotFoundException("Proposta não encontrada.");

    const input = this.preencher(data).buildAtualizacao();

    if (Object.keys(input).length === 0) return existente;

    const atualizado = await this.repository.update(
      parsedId,
      existente.versao,
      input,
    );
    if (!atualizado)
      throw new ConflictException(
        "Proposta alterada por outro usuário. Consulte a versão atual.",
      );
    return atualizado;
  }

  async removeById(id: string): Promise<void> {
    const removed = await this.repository.remove(parseIdProposta(id));
    if (!removed) throw new NotFoundException("Proposta não encontrada.");
  }

  private preencher(data: UpdatePropostaDto): PropostaInputBuilder {
    return new PropostaInputBuilder()
      .withValor(data.valor)
      .withCondicoes(data.condicoes)
      .withObservacoes(data.observacoes)
      .withStatus(data.status)
      .withJustificativa(data.justificativa)
      .withPrazoResposta(data.prazoResposta)
      .withIdLote(data.idLote)
      .withIdCliente(data.idCliente)
      .withCodigo(data.codigo)
      .withDetalhes(data.detalhes);
  }
}
