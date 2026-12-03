import {
  AnexoEntity,
  type AnexoEntityProps,
} from "@modules/anexo/domain/models/anexo.entity";

export class AnexoBuilder {
  private readonly props: AnexoEntityProps = {
    idAnexo: 1,
    tipoArquivo: "application/pdf",
    caminhoArquivo: "lotes/2/matricula.pdf",
    dataUpload: new Date("2026-10-19T12:00:00.000Z"),
  };

  withIdAnexo(idAnexo: number): this {
    this.props.idAnexo = idAnexo;
    return this;
  }

  withTipoArquivo(tipoArquivo: string): this {
    this.props.tipoArquivo = tipoArquivo;
    return this;
  }

  withCaminhoArquivo(caminhoArquivo: string): this {
    this.props.caminhoArquivo = caminhoArquivo;
    return this;
  }

  build(): AnexoEntity {
    return new AnexoEntity({ ...this.props });
  }
}

export const umAnexo = () => new AnexoBuilder();
