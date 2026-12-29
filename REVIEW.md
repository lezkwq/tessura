# Revisão da Tessura — 29/12/2026

Prévia local concluída em React, Vite e TypeScript. Página principal na ordem pedida, quatro galerias, formulário de uma pergunta por vez, preços integrados, Privacidade, Cookies e 404. CSS próprio, fontes e imagens locais, conteúdo pré-renderizado em HTML.

**Abrir:** http://127.0.0.1:4173. O servidor entrega o build de produção independente do Vite. Para reiniciar: na pasta tessura, execute `node scripts/serve.mjs`.

## Trabalhos conferidos

| Site acessado | Confirmado no próprio site | Capturas salvas |
|---|---|---|
| [Sítio Paraíso](https://www.sitioparaisomarituba.com.br) | Eventos; Marituba, PA; piscinas, campo e área coberta; consulta pelo WhatsApp | Computador 1440×900, celular 390×844, apresentação do sítio e eventos; card 1440×850 |
| [Addsky](https://www.addsky.com.br) | Escola de pilotagem; Blumenau, SC; cursos, equipe e frota; WhatsApp | Computador, celular, apresentação da escola e cursos; card |
| [Nos Trinks Lava Car](https://www.nostrinkslavacar.com.br) | Centro automotivo Nostrink’s; Porto Belo, SC; lavação, estética e reparos; WhatsApp | Computador, celular, apresentação e serviços; card |
| [Salão José Leal](https://www.salaojoseleal.com.br) | Cabelo e maquiagem; Belém, PA; mechas, correção de cor e hora marcada; WhatsApp | Computador, celular, sobre e serviços; card |

Os 20 JPGs existem e foram conferidos no servidor. Logos originais transparentes de Sítio Paraíso, Addsky e José Leal foram preservados. O Nostrink’s usa o nome em tipografia, como no site: não foi inventado logo. Fundos claros presentes nas identidades de Sítio Paraíso e Addsky preservam o contraste das marcas originais. Não foram atribuídos aos projetos resultados, depoimentos ou configurações de Google/IA não comprovadas; as etiquetas ficam em Site e WhatsApp.

## Verificação executada

- Build e TypeScript: aprovados. Não há ferramenta de lint configurada.
- 14 grupos funcionais em Edge/Playwright: aprovados, sem erros JavaScript. Âncoras e destinos, imagens, hover/toque, galerias, foco, Esc, menu, FAQ, quatro seleções de preço, respostas preservadas e três caminhos do formulário.
- Mensagem do WhatsApp conferida via URLSearchParams, com acentos e quebras exatas. Os links de teste foram interceptados; nenhuma conversa foi enviada.
- Consentimento, recusa e reabertura aprovados. Build separado com identificadores fictícios provou scripts só após aceite, conclusão só no clique final e revogação. Nenhum dado enviado a Google ou Meta. Build entregue sem identificadores.
- 360×800, 390×844, 430×932, 768×1024 e 1440×900: sem rolagem horizontal; botões da abertura dentro da primeira tela. Rede em movimento, progressão da camada, movimento reduzido e gesto Voltar testados em execução.
- Rotas diretas e status 404 real aprovados localmente. Títulos, descrição, canonical, Open Graph, favicon, JSON-LD, robots e sitemap conferidos. Prévia bloqueada para indexação. HTML principal legível com JavaScript desativado.
- Revisão visual das capturas: abertura azul, tipografia grande, pílulas, grade em duas colunas, serviços escuros, foto circular reservada e alternância de seções. Não houve teste em Safari/iPhone físico, leitor de tela ou medição de Core Web Vitals em rede móvel.

## Pendências

Foto real em `public/images/leandro.jpg`; identificadores de Google Analytics e Meta Pixel; domínio, DNS e redirecionamento na hospedagem. Na publicação autorizada, ativar indexação e informar a data real de publicação no sitemap. Depoimento só se Leandro fornecer um real e autorizado.

Commit e push na `main` autorizados posteriormente pelo Leandro e executados. Código enviado em [493e22c](https://github.com/lezkwq/tessura/commit/493e22c), no repositório [lezkwq/tessura](https://github.com/lezkwq/tessura). Nenhum comando de deploy ou publicação foi executado.

Capturas principais e resultados em `review/`. Detalhes de execução em [README.md](README.md).
