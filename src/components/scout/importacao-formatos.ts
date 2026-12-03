import type { TipoImportacao } from "@/lib/api/cadastro";

export type ColunaCsv = { chave: string; rotulo: string; exemplo: string; obrigatoria: boolean };

export type FormatoImportacao = {
  nome: string;
  nota: string;
  arquivoModelo: string;
  colunas: ColunaCsv[];
};

export const FORMATOS_IMPORTACAO: Record<TipoImportacao, FormatoImportacao> = {
  velaid: {
    nome: "VelaID",
    nota: "Cadastro único de atletas da CBVela.",
    arquivoModelo: "modelo-velaid.csv",
    colunas: [
      { chave: "codigo", rotulo: "Código VelaID", exemplo: "SP-1234", obrigatoria: true },
      { chave: "nome", rotulo: "Nome completo", exemplo: "Marina Lemos", obrigatoria: true },
      { chave: "genero", rotulo: "Gênero", exemplo: "F ou M", obrigatoria: true },
      {
        chave: "data_nascimento",
        rotulo: "Data de nascimento",
        exemplo: "15/03/2005",
        obrigatoria: true,
      },
      { chave: "clube", rotulo: "Clube", exemplo: "Iate Clube de Santos", obrigatoria: false },
      { chave: "cidade", rotulo: "Cidade", exemplo: "Santos", obrigatoria: false },
      { chave: "uf", rotulo: "UF", exemplo: "SP", obrigatoria: false },
      { chave: "ws_id", rotulo: "ID World Sailing", exemplo: "BRAML05", obrigatoria: false },
      { chave: "email", rotulo: "E-mail", exemplo: "atleta@exemplo.com", obrigatoria: false },
    ],
  },
  ranking_cbvela: {
    nome: "Ranking CBVela",
    nota: "Resultados nacionais do Ranking CBVela.",
    arquivoModelo: "modelo-ranking-cbvela.csv",
    colunas: [
      { chave: "velaid", rotulo: "Código VelaID", exemplo: "SP-1234", obrigatoria: true },
      {
        chave: "nivel",
        rotulo: "Nível",
        exemplo: "brasileiro, estadual ou regional",
        obrigatoria: true,
      },
      {
        chave: "evento",
        rotulo: "Evento",
        exemplo: "Campeonato Brasileiro ILCA 7",
        obrigatoria: true,
      },
      { chave: "data", rotulo: "Data", exemplo: "12/10/2026", obrigatoria: true },
      { chave: "posicao", rotulo: "Posição", exemplo: "3", obrigatoria: true },
      { chave: "tamanho_frota", rotulo: "Tamanho da frota", exemplo: "42", obrigatoria: true },
      { chave: "pontos", rotulo: "Pontos", exemplo: "125,5", obrigatoria: true },
    ],
  },
};

/** Só o cabeçalho (BOM UTF-8 para o Excel), sem linha de exemplo: ninguém importa dado inventado. */
export function modeloCsv(tipo: TipoImportacao): string {
  return "\uFEFF" + FORMATOS_IMPORTACAO[tipo].colunas.map((c) => c.chave).join(";") + "\r\n";
}
