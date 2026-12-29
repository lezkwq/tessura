import { site } from "../data/site";
export function linkDaConversa(
  destino: string,
  abertura: string,
  detalhes: string[],
  pergunta: string,
) {
  const linhas = detalhes.map((linha) => linha.trim()).filter(Boolean);
  const mensagem = [abertura.trim(), linhas.join("\n"), pergunta.trim()]
    .filter(Boolean)
    .join("\n\n");
  return "https://wa.me/" + destino + "?text=" + encodeURIComponent(mensagem);
}
export const directLink = linkDaConversa(
  site.destination,
  site.directMessage,
  [],
  "",
);
export function formMessage(a: string[]) {
  return `Oi Leandro, meu nome é ${a[0]}.\nMeu negócio é ${a[1]}, de ${a[2]}.\nProcuro: ${a[3]}.\nHoje meu negócio está assim: ${a[4]}.\nSobre o investimento: ${a[5]}.\nVim pelo site tessura.com.br e quero conversar sobre meu site.`;
}
export function formLink(a: string[]) {
  return linkDaConversa(site.destination, formMessage(a), [], "");
}
