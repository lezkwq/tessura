# Tessura — continuação de arquitetura e foto

Base preservada: main, commit f994e98177c57f12ddb9ebebfc531f1260d37992.

**Prévia local:** http://127.0.0.1:4173 · [Trabalhos](http://127.0.0.1:4173/trabalhos) · [Sobre](http://127.0.0.1:4173/sobre).

## O que mudou

A principal reúne serviços, entrega e processo em uma única seção resumida. Mantém os quatro cards, investimento, Sobre curto, dúvidas e formulário. A altura medida caiu de 13.285 para 10.070 px em 390 px e de 9.458 para 7.383 px em 1440 px. Não há os três blocos antigos nem espaço residual.

/trabalhos aprofunda os quatro projetos com as capturas e os fatos já aprovados, âncoras próprias e link externo só ao fim de cada detalhe. /sobre apresenta o Leandro e seu jeito de trabalhar. As duas páginas terminam no mesmo componente de formulário da principal. Menu e rodapé refletem as novas rotas; Contato aponta ao formulário da página atual. A opção de preço é preservada por parâmetro ao navegar.

Cores, fontes, símbolo, preços, condições, perguntas, mensagem do WhatsApp e lógica do formulário foram preservados. Nenhuma captura dos sites dos clientes precisou ser refeita. Privacidade, Cookies, busca, compartilhamento e 404 continuam funcionando. Sitemap e metadados incluem as cinco páginas canônicas.

## Foto

A foto enviada foi convertida de forma determinística para cinza em public/images/leandro.jpg: JPG 640×640, 25.136 bytes. A conferência dos canais do arquivo decodificado encontrou diferença máxima zero entre R, G e B. Não houve alteração artificial de rosto, corpo, roupa ou fundo. O recorte é feito pelo CSS e o filtro grayscale(1) foi mantido. A mesma imagem aparece na abertura, no Sobre curto e na página Sobre. Nenhum LR aparece no site atual.

## Verificação real

Build de produção e TypeScript aprovados. Suíte original: 14 grupos aprovados. Correção de arquitetura: 24 grupos aprovados, sem erro JavaScript. Também foram executados os testes existentes de imagens, movimento/toque, revisão visual e consentimento com scripts externos interceptados.

Conferidas as três páginas em 390×844, 430×932, 768×1024 e 1440×900; principal também em 360×800. Sem rolagem horizontal. Formulário completo e seus três caminhos testados em celular e computador em cada página; mensagem decodificada exata, sem enviar conversa. Preços, navegação, escolha preservada, menu, galeria, foco, Esc, gesto Voltar, movimento reduzido, rotas diretas, HTML sem JavaScript, canonical, descrição, Open Graph e sitemap conferidos. Foto e páginas completas revisadas visualmente.

Limites: teste em Edge/Chromium com emulação de toque; não houve teste em iPhone físico/Safari nem auditoria de desempenho em rede móvel real.

## Entrega e pendências

Commit e push na main foram autorizados para esta continuação e serão confirmados pelo hash na entrega da conversa. Nenhum deploy ou configuração de domínio foi executado. Nenhum identificador real ou fictício foi incluído no build entregue; os fictícios foram usados apenas no teste isolado, com rede interceptada.

Pendências restantes: identidade visual e logo definitivos, identificadores de medição e configuração do domínio.

Capturas atuais: [review/v2](review/v2). Execução: [README.md](README.md). As evidências anteriores permanecem no histórico.
