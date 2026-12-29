# Tessura — prévia local

Site estático em React, Vite e TypeScript, com CSS próprio e HTML pré-renderizado. Sem backend ou envio automático de mensagens. Commit e push na `main` foram autorizados posteriormente pelo Leandro e executados em [lezkwq/tessura](https://github.com/lezkwq/tessura). Nenhum comando de deploy ou publicação foi executado.

## Abrir a versão pronta

Na pasta deste arquivo, execute:

```sh
node scripts/serve.mjs
```

Abra http://127.0.0.1:4173. O servidor entrega a pasta `dist`, com página principal, `/trabalhos`, `/sobre`, `/privacidade`, `/cookies` e status 404 real. Não abra `index.html` diretamente pelo explorador; os recursos usam caminhos de site. Encerre o servidor com Ctrl+C.

## Desenvolvimento e build

Node 22.12 ou superior. Dependências travadas em `pnpm-lock.yaml` (pnpm 11.25). Com npm instalado, os scripts também podem ser executados por npm, mas mantenha o lockfile do gerenciador escolhido.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm typecheck
pnpm build
pnpm preview
```

O build gera páginas HTML com o conteúdo completo, sem depender do JavaScript para a leitura inicial. `pnpm build` já inclui a verificação de tipos. Não foi acrescentado um linter ao projeto.

## Editar conteúdo

- `src/data/site.ts`: textos, links, número, preços, serviços e perguntas.
- `src/data/projects.ts`: os quatro trabalhos confirmados, ordem e descrições.
- `src/data/summary.ts`: a entrega resumida e os textos compartilhados do Sobre.
- `src/data/routes.ts`: rotas, metadados e códigos das opções de preço.
- `src/styles.css`: identidade visual e responsividade.
- `public/images/projects/`: capturas reais e cards em JPG. Logos disponíveis em PNG transparente.
- `public/icons/`: SVGs locais das redes.
- `public/fonts/`: Onest e Source Serif 4 locais, com licenças.
- `public/images/logo-tessura.png` e `logo-tessura-branca.png`: assinaturas oficiais derivadas da imagem horizontal enviada. A branca é usada no topo, menu e rodapé.
- `public/images/avatar-tessura.png` e `public/apple-touch-icon.png`: avatar oficial com fundo opaco.
- `public/images/og-tessura.jpg`: imagem oficial de compartilhamento, 1200×630.
- `public/favicon-16.png`, `favicon-32.png` e `favicon-192.png`: símbolo oficial com fundo azul marinho opaco.

A foto real enviada pelo Leandro está em `public/images/leandro.jpg`, convertida de forma determinística para preto e branco, em JPG 640×640. O mesmo arquivo alimenta a abertura em 4:5, o círculo do Sobre da principal e a página `/sobre`. O CSS mantém `grayscale(1)` como proteção. O recorte é feito pelo CSS, com rosto centralizado. Não há mais espaço reservado com LR no site.

O formulário usa um único componente nas três páginas. O parâmetro `?opcao=pagina-unica`, `institucional`, `ecommerce` ou `ajuda` permite preservar uma escolha ao navegar. Os botões de preço atualizam esse parâmetro e os links de Trabalhos/Sobre o mantêm. Nenhuma resposta pessoal vai para o endereço nem é guardada em servidor.

## Medição e publicação futura

Copie `.env.example` para `.env.local` e preencha os identificadores reais de Google Analytics e Meta Pixel somente quando forem fornecidos. Sem eles, nenhum script de medição carrega. O aceite é exigido; eventos não incluem respostas do formulário. A preferência pode ser revista no rodapé.

A prévia permanece com `noindex, nofollow` e robots bloqueando indexação. Só após autorização de publicação, defina `VITE_PUBLIC_SITE=true` no ambiente de produção e gere novo build. O robots final permite busca e OAI-SearchBot e bloqueia GPTBot. O sitemap usa os cinco endereços canônicos; `lastmod` foi omitido porque ainda não existe data real de publicação. Acrescente essa data quando a publicação ocorrer.

`vercel.json` prepara o build estático. O domínio canônico é https://tessura.com.br, sem o prefixo; o redirecionamento antigo foi removido e a configuração de domínio será feita pelo Leandro na Vercel. O domínio, DNS, redirecionamento e status 404 ainda devem ser confirmados na hospedagem quando a publicação for autorizada. A prévia local não executa esse redirecionamento.

## Testes reproduzíveis

Com a prévia em 4173 e Microsoft Edge instalado:

```sh
node tests/qa.mjs
node tests/assets.mjs
node tests/motion-mobile.mjs
node tests/visual.mjs
node tests/measurement.mjs
node tests/architecture.mjs
```

Os testes salvam as novas evidências em `../revisao-v2`. As capturas da entrega atual e os resultados também ficam em `review/v2`. A medição usa outro build em `work/measurement-build`, porta 4174, identificadores fictícios e interceptação dos scripts externos. Não envia dados ao Google, Meta nem mensagens pelo WhatsApp. O build de produção permanece sem identificadores.

O teste de arquitetura compara a altura da principal com as capturas da primeira entrega, registradas em `tests/fixtures/v1-layout.json`. As capturas da versão anterior continuam em `review/` como histórico; a revisão atual está em `review/v2`.

Identidade visual aplicada a partir das quatro imagens oficiais, mantendo o restante do visual e o conteúdo. Pendências: identificadores de medição e configuração de domínio na Vercel pelo Leandro. O push na main está autorizado; não executar deploy manual.

Validação realizada em Edge/Chromium com larguras de 360, 390, 430, 768 e 1440 px, emulação de toque e movimento reduzido. Não equivale a teste em iPhone físico, Safari, leitores de tela ou auditoria de desempenho em conexão móvel real.

Para conferir especificamente marca, ícones, transparência e domínio: `node tests/brand.mjs`. Evidências atuais em `review/brand` e `../revisao-identidade`. Relatório: [BRANDING.md](BRANDING.md).
