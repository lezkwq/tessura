import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects, ProjectGallery } from "./components/Projects";
import {
  DeliverySummary,
  HowItWorks,
  Pricing,
  About,
  Faq,
} from "./components/Sections";
import { LeadForm } from "./components/LeadForm";
import { Footer } from "./components/Footer";
import { CookieBanner } from "./components/CookieBanner";
import { WhatsAppButton } from "./components/Shared";
import { Legal } from "./components/Legal";
import { track } from "./lib/analytics";
import { projects } from "./data/projects";
import {
  normalizePath,
  choiceFromCode,
  codeFromChoice,
} from "./data/routes";
import { WorkDetails } from "./components/WorkDetails";
import { PageIntro } from "./components/PageIntro";
export function App({ path = "/" }: { path?: string }) {
  const route = normalizePath(path),
    home = route === "/",
    formPage = ["/", "/trabalhos", "/sobre"].includes(route);
  const [menu, setMenu] = useState(false),
    [gallery, setGallery] = useState<number | null>(null),
    [selection, setSelection] = useState<{ value: string; key: number } | null>(
      null,
    ),
    [cookiesRevision, setCookiesRevision] = useState(0),
    [cookiesVisible, setCookiesVisible] = useState(false),
    [contactVisible, setContactVisible] = useState(false);
  useEffect(() => {
    const choice = choiceFromCode(
      new URLSearchParams(location.search).get("opcao"),
    );
    if (choice) setSelection({ value: choice, key: Date.now() });
  }, []);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            el.classList.add("reveal-in");
            el.classList.remove("reveal-pending");
            observer.unobserve(el);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
      el.style.setProperty("--delay", `${(i % 3) * 70}ms`);
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [path]);
  useEffect(() => {
    const el = document.getElementById("contato");
    if (!el) return;
    const ob = new IntersectionObserver(
      ([e]) => setContactVisible(e.isIntersecting),
      { threshold: 0 },
    );
    ob.observe(el);
    return () => ob.disconnect();
  }, []);
  useEffect(() => {
    const back = () => setGallery(null);
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);
  const openGallery = (i: number) => {
    history.pushState(
      { ...history.state, tessuraGallery: true },
      "",
      location.href,
    );
    setGallery(i);
  };
  const closeGallery = () => {
    setGallery(null);
    if (history.state?.tessuraGallery) history.back();
  };
  const choose = (value: string) => {
    setSelection({ value, key: Date.now() });
    const url = new URL(location.href);
    url.searchParams.set("opcao", codeFromChoice(value));
    url.hash = "contato";
    history.replaceState(history.state, "", url);
    track("clique_preco", { opcao: value });
    document.getElementById("contato")?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header
        open={menu}
        setOpen={setMenu}
        path={route}
        option={selection ? codeFromChoice(selection.value) : ""}
      />
      {formPage ? (
        <main id="conteudo">
          {home ? (
            <>
              <Hero />
              <Projects onOpen={openGallery} />
              <HowItWorks />
              <DeliverySummary />
              <Pricing onChoose={choose} />
              <Faq />
            </>
          ) : route === "/trabalhos" ? (
            <>
              <PageIntro
                title="Trabalhos entregues"
                description="Sites reais, de negócios reais, já no ar. Toque em um trabalho para ver como ele ficou no celular e no computador, o que o site apresenta e como o cliente chega até a conversa no WhatsApp."
              />
              <Projects onOpen={openGallery} page />
              <WorkDetails />
            </>
          ) : (
            <About full />
          )}
          {home && <LeadForm selection={selection} />}
        </main>
      ) : (
        <Legal
          type={
            route === "/privacidade"
              ? "privacidade"
              : route === "/cookies"
                ? "cookies"
                : "404"
          }
        />
      )}
      <Footer
        onCookies={() => setCookiesRevision((v) => v + 1)}
        path={route}
        option={selection ? codeFromChoice(selection.value) : ""}
      />
      <CookieBanner
        revision={cookiesRevision}
        hidden={
          menu || gallery !== null || (contactVisible && cookiesRevision === 0)
        }
        onVisible={setCookiesVisible}
      />
      <WhatsAppButton
        hidden={menu || gallery !== null || cookiesVisible || contactVisible}
      />
      {gallery !== null && (
        <ProjectGallery
          index={gallery}
          onClose={closeGallery}
          onNext={() => setGallery((i) => ((i ?? 0) + 1) % projects.length)}
        />
      )}
    </>
  );
}
