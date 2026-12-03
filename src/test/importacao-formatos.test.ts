import { describe, expect, it } from "vitest";
import { modeloCsv } from "@/components/scout/importacao-formatos";

// Contrato com o parser do back: as chaves vêm de vela-back/src/importacao/velaid.ts e ranking.ts.
describe("modeloCsv", () => {
  it("velaid traz só o cabeçalho exato", () => {
    expect(modeloCsv("velaid")).toBe(
      "\uFEFFcodigo;nome;genero;data_nascimento;clube;cidade;uf;ws_id;email\r\n",
    );
  });

  it("ranking_cbvela traz só o cabeçalho exato", () => {
    expect(modeloCsv("ranking_cbvela")).toBe(
      "\uFEFFvelaid;nivel;evento;data;posicao;tamanho_frota;pontos\r\n",
    );
  });
});
