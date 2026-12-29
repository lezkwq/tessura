import { site } from "../data/site";
import { directLink } from "../lib/conversation";
export function Legal({ type }: { type: "privacidade" | "cookies" | "404" }) {
  if (type === "404")
    return (
      <main id="conteudo" className="error-page section-dark">
        <div className="wrap">
          <p className="eyebrow">404 · Página não encontrada</p>
          <h1>
            Esse endereço
            <br /> ficou pelo caminho.
          </h1>
          <p className="lead-serif">Mas a conversa pode começar por aqui.</p>
          <div className="hero-actions">
            <a className="button button-light" href="/">
              Voltar à página principal
            </a>
            <a className="button button-outline" href="/#contato">
              Ir para o formulário
            </a>
          </div>
        </div>
      </main>
    );
  return (
    <main id="conteudo" className="legal-page">
      <div className="legal-heading section-dark">
        <div className="wrap">
          <p className="eyebrow">Leandro, da Tessura.</p>
          <h1>{type === "privacidade" ? "Privacidade" : "Cookies"}</h1>
          <p>Última atualização: {site.updated}.</p>
        </div>
      </div>
      <article className="legal-content wrap">
        {type === "privacidade" ? (
          <>
            <p className="lead-serif">
              Uma conversa direta também pede clareza sobre seus dados.
            </p>
            <h2>O que acontece no formulário</h2>
            <p>
              O formulário não guarda dados em servidor. Suas respostas ficam
              temporariamente na memória desta página e são apagadas ao
              recarregar ou fechar a aba. Ele só monta uma mensagem para abrir
              no seu próprio WhatsApp. Você decide se quer enviar.
            </p>
            <h2>Quando você fala comigo</h2>
            <p>
              Se você enviar a mensagem, eu recebo as informações que você
              escolheu compartilhar para conversar sobre o seu site. Ao chamar
              pelo WhatsApp, Instagram ou LinkedIn, também valem as regras de
              privacidade dessas plataformas.
            </p>
            <h2>Medição de visitas e cliques</h2>
            <p>
              A medição só é ativada depois que você aceita cookies e quando uma
              ferramenta estiver configurada. Ferramentas como Google Analytics
              e Meta Pixel podem usar cookies de medição quando o Leandro ativar
              tráfego pago. Os eventos previstos são visitas, cliques no
              WhatsApp, cliques em preço e conclusão do formulário, registrada
              apenas no clique final para abrir o WhatsApp. As respostas do
              formulário não são enviadas aos eventos de medição.
            </p>
            <p>
              Você pode recusar cookies e continuar usando o site. Na prévia,
              nenhum identificador de medição está configurado. Saiba mais na{" "}
              <a href="/cookies/">página de cookies</a>.
            </p>
            <h2>Correção ou exclusão</h2>
            <p>
              Para pedir correção ou exclusão de informações que enviou em
              conversa, fale com Leandro pelo{" "}
              <a href={directLink} target="_blank" rel="noopener noreferrer">
                WhatsApp {site.phone}
              </a>{" "}
              ou pelo{" "}
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram tessura.studio
              </a>
              . A escolha de cookies pode ser alterada em “Preferências de
              cookies” no rodapé.
            </p>
            <h2>Quem atende você</h2>
            <p>
              Leandro Rosa, da Tessura. Base em Gaspar, Santa Catarina, com
              atendimento online.
            </p>
          </>
        ) : (
          <>
            <p className="lead-serif">
              Você escolhe se quer permitir a medição. O site funciona mesmo se
              recusar.
            </p>
            <h2>O que é um cookie?</h2>
            <p>
              É um pequeno arquivo que um site pode salvar no navegador para
              lembrar informações ou entender como ele é usado.
            </p>
            <h2>O que este site usa</h2>
            <p>
              Sua escolha de aceitar ou recusar é guardada no armazenamento
              local do navegador, com a chave tessura-consent. Isso permite
              lembrar sua preferência quando você voltar. Esse registro é
              necessário para respeitar sua decisão e não contém as respostas do
              formulário.
            </p>
            <p>
              Cookies de medição podem ser usados por ferramentas como Google
              Analytics e Meta Pixel, quando o Leandro as configurar para medir
              visitas e cliques de contato. Esses scripts só carregam depois do
              aceite. Sem identificadores configurados, nenhum script de medição
              é carregado.
            </p>
            <h2>Como recusar ou mudar de ideia</h2>
            <p>
              Use “Recusar” no aviso. Os botões de aceitar e recusar têm o mesmo
              peso. Você pode reabrir a escolha em “Preferências de cookies”, no
              rodapé. Se revogar uma permissão, novas medições deixam de ser
              enviadas pelo site.
            </p>
            <h2>Como apagar no navegador</h2>
            <p>
              Nas configurações de privacidade do seu navegador, procure dados
              de sites, cookies ou armazenamento. Localize tessura.com.br e
              apague os dados. Isso também apaga a preferência salva, e o aviso
              aparece novamente. Cookies já criados por plataformas externas
              podem precisar ser apagados por essas configurações.
            </p>
            <h2>Links para outras plataformas</h2>
            <p>
              Ao abrir WhatsApp, Instagram ou LinkedIn, você entra em outra
              plataforma, que tem suas próprias regras de cookies. Leia também a{" "}
              <a href="/privacidade/">página de privacidade</a>.
            </p>
          </>
        )}
        <a className="button button-navy" href="/">
          Voltar à página principal
        </a>
      </article>
    </main>
  );
}
