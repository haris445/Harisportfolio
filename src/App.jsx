import { useCallback, useEffect, useState } from "react";
import Cursor from "./components/Cursor.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import BridgeGame from "./components/BridgeGame.jsx";
import Work from "./components/Work.jsx";
import Projects from "./components/Projects.jsx";
import AboutPage from "./components/AboutPage.jsx";
import CaseStudy from "./components/CaseStudy.jsx";
import { CASES } from "./cases.js";
import Journey from "./components/Journey.jsx";
import Footer from "./components/Footer.jsx";
import CaseStudyModal from "./components/CaseStudyModal.jsx";
import Stickers from "./components/Stickers.jsx";
import useReveal from "./hooks/useReveal.js";
import useSmoothScroll from "./hooks/useSmoothScroll.js";

const PAGES = { "#/project": "project", "#/about": "about" };
const TITLES = { project: "Projects | Haris", about: "About me | Haris", home: "Haris | UI/UX Designer" };

// "#/project/nexcore" gives "case/nexcore"; unknown hashes give null
function routeOf(hash) {
  if (PAGES[hash]) return PAGES[hash];
  const m = /^#\/project\/([\w-]+)$/.exec(hash);
  return m ? `case/${m[1]}` : null;
}

function pageFromHash() {
  return routeOf(location.hash) || "home";
}

function titleOf(page) {
  if (page.startsWith("case/")) {
    const c = CASES[page.slice(5)];
    return c ? `${c.title} case study | Haris` : TITLES.project;
  }
  return TITLES[page];
}

export default function App() {
  const [page, setPage] = useState(pageFromHash);
  const [caseOpen, setCaseOpen] = useState(false);
  const [caseIndex, setCaseIndex] = useState(0);

  const openCase = useCallback((i) => {
    setCaseIndex(i);
    setCaseOpen(true);
  }, []);
  const closeCase = useCallback(() => setCaseOpen(false), []);

  useEffect(() => {
    const sync = () => setPage(pageFromHash());
    // a click on a page link whose hash is already in the address bar fires no hashchange,
    // so switch the page from the click itself
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#/"]');
      if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const next = routeOf(a.getAttribute("href"));
      if (!next) return;
      if (location.hash === a.getAttribute("href")) e.preventDefault();
      setPage(next);
    };
    sync();
    addEventListener("hashchange", sync);
    document.addEventListener("click", onClick);
    return () => {
      removeEventListener("hashchange", sync);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    document.title = titleOf(page);
    // jump, don't glide: stop any wheel glide from the last page, then open at the top
    dispatchEvent(new Event("pageswitch"));
    if (page !== "home") {
      scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const id = location.hash.slice(1);
    if (!id || id.startsWith("/")) {
      scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, [page]);

  useReveal(page);
  useSmoothScroll(closeCase);

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Cursor />
      <Nav page={page} />
      <main id="main">
        {page === "project" ? (
          <Projects onOpenCase={openCase} />
        ) : page === "about" ? (
          <AboutPage />
        ) : page.startsWith("case/") ? (
          <CaseStudy key={page} slug={page.slice(5)} />
        ) : (
          <>
            <Hero />
            <Marquee />
            <About />
            <Services />
            <BridgeGame />
            <Work onOpenCase={openCase} />
            <Journey />
          </>
        )}
      </main>
      <Footer />
      <CaseStudyModal open={caseOpen} index={caseIndex} onClose={closeCase} />
      <Stickers page={page} />
    </>
  );
}

