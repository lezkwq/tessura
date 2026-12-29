# Identidade visual e domínio oficial

As quatro imagens enviadas foram usadas na ordem indicada, por transformações determinísticas de recorte, remoção de fundo, recoloração e redimensionamento. Não houve geração ou redesenho do símbolo. O restante do layout, cores, fontes, preços, formulário e textos das páginas foi preservado.

| Imagem recebida | Arquivos finais | Uso |
|---|---|---|
| 1 — assinatura horizontal | `public/images/logo-tessura.png`, `public/images/logo-tessura-branca.png` | PNGs transparentes recortados em 1433×525. Versão branca no topo, rodapé e menu aberto; detalhe azul preservado. |
| 2 — avatar | `public/images/avatar-tessura.png`, `public/apple-touch-icon.png` | Avatar 800×800 e ícone Apple 180×180, ambos com fundo opaco. |
| 3 — compartilhamento | `public/images/og-tessura.jpg` | JPG 1200×630, centralizado, sem distorção. Usado em Open Graph e Twitter de todas as páginas. |
| 4 — favicon | `public/favicon-16.png`, `public/favicon-32.png`, `public/favicon-192.png` | Recorte próximo do símbolo, com fundo azul marinho opaco, sem cortar o desenho. |

Criados: duas assinaturas, avatar, favicons 16 e 192, componente compartilhado `Brand.tsx`, teste `brand.mjs` e evidências em `review/brand`.

Substituídos: OG, Apple Touch e favicon 32. Removido: `public/favicon.svg`, com a letra antiga. Atualizados: Header, Footer, CSS da marca, HTML, configuração de domínio, pré-renderização, documentação e expectativas de domínio nos testes. O nome pessoal foi retirado do topo e do rodapé, inclusive da linha de copyright, mantendo o conteúdo das páginas.

O domínio canônico passou a ser **https://tessura.com.br**. Canonical, OG, Twitter, JSON-LD, sitemap e referência do robots publicado usam esse endereço. O redirecionamento antigo que forçava o prefixo foi removido de `vercel.json`; o Leandro fará a configuração do domínio na Vercel. A busca na árvore de arquivos do projeto, incluindo build e temporários, não encontrou o endereço antigo. Nenhuma configuração externa foi executada.

## Verificação executada

- Build de produção e TypeScript: aprovados.
- Suíte funcional existente: 14 grupos aprovados; arquitetura: 20; nova identidade: 6. Sem falhas.
- Testes existentes de imagens, movimento/toque, revisão visual e consentimento com destinos externos interceptados: aprovados. Nenhuma mensagem real enviada.
- Topo, rodapé e menu aberto/fechado revisados em 390×844 e 1440×900. Revisão responsiva existente também em 360, 430 e 768 px.
- Assinatura sem halo visível ou corte; máscaras alpha idênticas entre as duas versões e pixels do detalhe azul preservados. Avatar e ícones verificados como opacos; OG confirmado em 1200×630.
- Metadados das cinco páginas, ícones servidos como imagem e busca integral do domínio antigo conferidos.

Evidências: `review/brand`. Prévia local: http://127.0.0.1:4173. Validação em Edge/Chromium; sem teste em Safari ou dispositivo físico.

Commit e push na main autorizados nesta solicitação; o hash confirmado é informado na entrega. Não executar deploy manual. A publicação automática pela integração da Vercel fica a cargo da main.
