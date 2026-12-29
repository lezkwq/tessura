import { helpOption, plans, site } from "./site";

export const pageMetadata = {
  "/": { title: site.title, description: site.description },
  "/trabalhos": {
    title: "Trabalhos entregues | Leandro, da Tessura",
    description:
      "Conheça quatro sites reais de negócios locais, com capturas, detalhes de cada projeto e atendimento direto com Leandro, da Tessura.",
  },
  "/sobre": {
    title: "Sobre o Leandro | Tessura",
    description:
      "Conheça Leandro Rosa, da Tessura. Sites com fotos e dados reais, demonstração antes de pagar e atendimento humano a partir de Gaspar, SC.",
  },
  "/privacidade": {
    title: "Privacidade | Leandro, da Tessura",
    description:
      "Como o formulário e os dados de navegação são tratados no site da Tessura.",
  },
  "/cookies": {
    title: "Cookies | Leandro, da Tessura",
    description:
      "Entenda os cookies e escolha se deseja permitir a medição de visitas e cliques.",
  },
  "/404": {
    title: "Página não encontrada | Tessura",
    description: "Volte à página principal ou fale com Leandro, da Tessura.",
  },
} as const;
export function normalizePath(path: string) {
  return path.replace(/\/index\.html$/, "").replace(/\/+$/, "") || "/";
}
export function hasForm(path: string) {
  return path === "/";
}
export function navigationHref(href: string, path: string, option = "") {
  if (href === "#contato")
    return path === "/"
      ? "#contato"
      : "/" +
          (option ? "?opcao=" + encodeURIComponent(option) : "") +
          "#contato";
  if (href.startsWith("/#")) return path === "/" ? href.slice(1) : href;
  if (option && ["/trabalhos", "/sobre", "/"].includes(href))
    return href + "?opcao=" + encodeURIComponent(option);
  return href;
}
export const optionCodes = [
  "pagina-unica",
  "institucional",
  "ecommerce",
  "ajuda",
] as const;
export function choiceFromCode(code: string | null) {
  const index = optionCodes.findIndex((v) => v === code);
  return index < 0 ? null : index === 3 ? helpOption : plans[index].label;
}
export function codeFromChoice(value: string) {
  const index = [...plans.map((p) => p.label), helpOption].indexOf(value);
  return index < 0 ? "" : optionCodes[index];
}
