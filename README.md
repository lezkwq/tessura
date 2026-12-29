# Tessura — prévia local

Site estático em React, Vite e TypeScript, com CSS próprio e HTML pré-renderizado. Sem backend ou envio automático de mensagens. Commit e push na `main` foram autorizados posteriormente pelo Leandro e executados em [lezkwq/tessura](https://github.com/lezkwq/tessura). Nenhum comando de deploy ou publicação foi executado.

## Abrir a versão pronta

Na pasta deste arquivo, execute:

```sh
node scripts/serve.mjs
```

Abra http://127.0.0.1:4173. O servidor entrega a pasta `dist`, incluindo Privacidade, Cookies e status 404 real. Não abra `index.html` diretamente pelo explorador; os recursos usam caminhos de site. Encerre o servidor com Ctrl+C.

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
- `src/styles.css`: identidade visual e responsividade.
- `public/images/projects/`: capturas reais e cards em JPG. Logos disponíveis em PNG transparente.
- `public/icons/`: SVGs locais das redes.
- `public/fonts/`: Onest e Source Serif 4 locais, com licenças.

Substitua somente `public/images/leandro.jpg` pela foto real, mantendo o nome. O mesmo arquivo alimenta a abertura em 4:5 e o círculo do Sobre. O CSS já aplica preto e branco. Use foto com resolução suficiente e rosto centralizado; o atual LR é apenas o espaço reservado solicitado. Depois, execute o build novamente.

## Medição e publicação futura

Copie `.env.example` para `.env.local` e preencha os identificadores reais de Google Analytics e Meta Pixel somente quando forem fornecidos. Sem eles, nenhum script de medição carrega. O aceite é exigido; eventos não incluem respostas do formulário. A preferência pode ser revista no rodapé.

A prévia permanece com `noindex, nofollow` e robots bloqueando indexação. Só após autorização de publicação, defina `VITE_PUBLIC_SITE=true` no ambiente de produção e gere novo build. O robots final permite busca e OAI-SearchBot e bloqueia GPTBot. O sitemap usa os três endereços canônicos; `lastmod` foi omitido porque ainda não existe data real de publicação. Acrescente essa data quando a publicação ocorrer.

`vercel.json` prepara o build estático e o redirecionamento sem www para www. O domínio, DNS, redirecionamento e status 404 ainda devem ser confirmados na hospedagem quando a publicação for autorizada. A prévia local não executa esse redirecionamento.

## Testes reproduzíveis

Com a prévia em 4173 e Microsoft Edge instalado:

```sh
node tests/qa.mjs
node tests/assets.mjs
node tests/motion-mobile.mjs
node tests/visual.mjs
node tests/measurement.mjs
```

Os testes salvam evidências em `../revisao`. O teste de medição usa outro build em `work/measurement-build`, porta 4174, identificadores fictícios e interceptação dos scripts externos. Não envia dados ao Google, Meta nem mensagens pelo WhatsApp. O build de produção permanece sem identificadores.

Validação realizada em Edge/Chromium com larguras de 360, 390, 430, 768 e 1440 px, emulação de toque e movimento reduzido. Não equivale a teste em iPhone físico, Safari, leitores de tela ou auditoria de desempenho em conexão móvel real.
