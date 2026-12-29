import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects, ProjectGallery } from "./components/Projects";
import {
  Services,
  Deliverables,
  Process,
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
export function App({ path = "/" }: { path?: string }) {
  const home = path === "/" || path === "/index.html";
  const [menu, setMenu] = useState(false),
    [gallery, setGallery] = useState<number | null>(null),
    [selection, setSelection] = useState<{ value: string; key: number } | null>(
      null,
    ),
    [cookiesRevision, setCookiesRevision] = useState(0),
    [cookiesVisible, setCookiesVisible] = useState(false),
    [contactVisible, setContactVisible] = useState(false);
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
    track("clique_preco", { opcao: value });
    document
      .getElementById("contato")
      ?.scrollIntoView({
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
      <Header open={menu} setOpen={setMenu} home={home} />
      {home ? (
        <main id="conteudo">
          <Hero />
          <Projects onOpen={openGallery} />
          <Services />
          <Deliverables />
          <Process />
          <Pricing onChoose={choose} />
          <About />
          <Faq />
          <LeadForm selection={selection} />
        </main>
      ) : (
        <Legal
          type={
            path.startsWith("/privacidade")
              ? "privacidade"
              : path.startsWith("/cookies")
                ? "cookies"
                : "404"
          }
        />
      )}
      <Footer onCookies={() => setCookiesRevision((v) => v + 1)} />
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
