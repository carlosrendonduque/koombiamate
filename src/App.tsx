import React, { useMemo, useState, useEffect, createContext, useContext } from "react";
import styled, { createGlobalStyle, ThemeProvider } from "styled-components";

/**
 * Koombia Mate — Single-file React landing
 * Stack: React + styled-components + simple i18n (ES/EN)
 * - Tropical-Punk theme (green/fuchsia/yellow/black)
 * - Sections: Nav, Hero, Music, Manifesto, Newsletter, Footer
 * - Responsive, a11y-friendly, lightweight
 *
 * How to use in a CRA/Vite app:
 * 1) Drop this file as src/App.jsx and ensure styled-components is installed.
 * 2) Replace YOUTUBE_VIDEO_ID and social links.
 * 3) Start dev server.
 */

// ===== Theme =====
const theme = {
  colors: {
    bg: "#0A0A0A",
    text: "#FFFFFF",
    green: "#008F39", // Verde mate intenso
    pink: "#FF007F",  // Fucsia neón
    yellow: "#FFED00", // Amarillo ácido
    muted: "#1E1E1E",
    border: "#2A2A2A",
  },
  fonts: {
    display: `system-ui, -apple-system, Segoe UI, Roboto, Inter, Helvetica, Arial, sans-serif`,
    body: `Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif`,
  },
  radii: {
    xl: "1rem",
    full: "999px",
  }
};

const Global = createGlobalStyle`
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  html, body, #root { height: 100%; }
  body { margin: 0; background: ${theme.colors.bg}; color: ${theme.colors.text}; font-family: ${theme.fonts.body}; }
  a { color: inherit; text-decoration: none; }
  img { max-width: 100%; display: block; }
`;

// ===== Simple i18n (no deps) =====
const strings = {
  es: {
    nav_music: "Música",
    nav_video: "Video",
    nav_manifesto: "Manifiesto",
    nav_contact: "Contacto",
    listen: "Escuchar ahora",
    hero_title_line1: "Tropical-Punk",
    hero_title_line2: "Cumbia Mutante",
    hero_title_line3: "Electro Ritual",
    hero_desc: "Fusionamos cumbia, ritmos latinos, reguetón experimental, electrónica y punk con inteligencia artificial. El resultado: música mutante para bailar, resistir y vibrar en cualquier lugar del mundo.",
    music_title: "Último lanzamiento",
    manifesto_title: "Manifiesto",
    manifesto_body: "Koombia Mate es un laboratorio sonoro y visual donde se cruzan raíces y máquinas. La inteligencia artificial amplifica lo humano: muta la cumbia, hackea el punk y desata la electrónica como trance colectivo hacia territorios inéditos.",
    newsletter_title: "Suscríbete",
    newsletter_desc: "Recibe lanzamientos, fechas y visuales exclusivos.",
    newsletter_placeholder: "tu@email.com",
    newsletter_cta: "Unirme",
    footer_rights: "© ",
  },
  en: {
    nav_music: "Music",
    nav_video: "Video",
    nav_manifesto: "Manifesto",
    nav_contact: "Contact",
    listen: "Listen now",
    hero_title_line1: "Tropical-Punk",
    hero_title_line2: "Mutant Cumbia",
    hero_title_line3: "Electro Ritual",
    hero_desc: "We fuse cumbia, Latin rhythms, experimental reggaeton, electronic music, and punk with artificial intelligence. The result: mutant music to dance, resist, and vibrate anywhere in the world.",
    music_title: "Latest release",
    manifesto_title: "Manifesto",
    manifesto_body: "Koombia Mate is a sonic and visual laboratory where roots and machines collide. Artificial intelligence amplifies the human: it mutates cumbia, hacks punk, and unleashes electronics as a collective trance into uncharted territories.",
    newsletter_title: "Newsletter",
    newsletter_desc: "Get releases, dates and exclusive visuals.",
    newsletter_placeholder: "you@email.com",
    newsletter_cta: "Join",
    footer_rights: "© ",
  }
};

const LangCtx = createContext({ lang: "es", t: (k)=>k, setLang: ()=>{} });
const useI18n = () => useContext(LangCtx);

// ===== UI Primitives =====
const Container = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 1.25rem;
`;

const Button = styled.a`
  display: inline-flex; align-items: center; gap: .5rem;
  padding: .8rem 1.1rem; border-radius: ${theme.radii.xl};
  background: ${theme.colors.pink}; color: #fff; font-weight: 800;
  letter-spacing: .2px; transition: transform .12s ease;
  &:hover { transform: translateY(-1px); }
`;

const GhostButton = styled.a`
  display: inline-flex; align-items: center; gap: .5rem;
  padding: .8rem 1.1rem; border-radius: ${theme.radii.xl};
  border: 1px solid ${theme.colors.border}; color: #fff; font-weight: 700;
  backdrop-filter: blur(6px);
`;

const Pill = styled.button`
  border: 1px solid ${theme.colors.border};
  background: ${theme.colors.muted}; color: #fff;
  padding: .35rem .7rem; border-radius: ${theme.radii.full};
  font-size: .85rem; cursor: pointer; opacity: .9;
  &:hover{ opacity: 1; }
`;

// ===== Sections =====
const Nav = () => {
  const { lang, setLang, t } = useI18n();
  return (
    <NavWrap>
      <Container className="inner">
        <Logo href="#">KM</Logo>
        <nav className="links">
          <a href="#music">{t("nav_music")}</a>
          <a href="#video">{t("nav_video")}</a>
          <a href="#manifesto">{t("nav_manifesto")}</a>
          <a href="#contact">{t("nav_contact")}</a>
        </nav>
        <div className="right">
          <GhostButton href="#music">{t("listen")}</GhostButton>
          <Pill
            onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
            aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
          >
            {lang === 'es' ? 'EN' : 'ES'}
          </Pill>

        </div>
      </Container>
    </NavWrap>
  );
};

const NavWrap = styled.header`
  position: sticky; top: 0; z-index: 40;
  backdrop-filter: blur(8px);
  background: rgba(10,10,10,.55);
  border-bottom: 1px solid ${theme.colors.border};
  .inner{ display:flex; align-items:center; justify-content:space-between; padding: .9rem 1.25rem; }
  .links{ display:none; gap:1rem; }
  .right{ display:flex; align-items:center; gap:.6rem; }
  @media(min-width: 800px){ .links{ display:flex; } }
`;

// const Logo = styled.a`
//   font-weight: 900; letter-spacing: 1px; color: ${theme.colors.pink};
//   background: ${theme.colors.green}; width: 42px; height: 42px; border-radius: 999px;
//   display:flex; align-items:center; justify-content:center;
// `;

const Logo = () => (
  <a href="#">
    <img src="/logo.jpg" alt="Koombia Mate" style={{ height: "42px", width: "42px", borderRadius: "50%" }} />
  </a>
);

const Hero = () => {
  const { t } = useI18n();
  return (
    <HeroWrap>
      <div className="blur pink"/>
      <div className="blur green"/>
      <Container>
        <h1>
          <span className="accent">{t("hero_title_line1")}</span> · {t("hero_title_line2")} · <span className="accent2">{t("hero_title_line3")}</span>
        </h1>
        <p>{t("hero_desc")}</p>
        <div className="cta">
          <Button href="#music">{t("listen")}</Button>
          <GhostButton href="#video">YouTube</GhostButton>
        </div>
      </Container>
    </HeroWrap>
  );
};

const HeroWrap = styled.section`
  position: relative; overflow: hidden; isolation: isolate;
  padding: 6rem 0 3rem;
  h1{ font-family:${theme.fonts.display}; font-weight: 1000; line-height: 1.05; font-size: clamp(2rem, 4.8vw, 4rem); }
  .accent{ color: ${theme.colors.pink}; }
  .accent2{ color: ${theme.colors.yellow}; }
  p{ margin-top: 1rem; max-width: 65ch; color: #e9e9e9; font-size: 1.1rem; }
  .cta{ display:flex; gap:.7rem; margin-top:1.4rem; flex-wrap:wrap; }
  .blur{ position:absolute; filter: blur(60px); opacity:.35; inset:auto; }
  .pink{ background:${theme.colors.pink}; width: 420px; height: 420px; right:-160px; top:-120px; border-radius:50%; }
  .green{ background:${theme.colors.green}; width: 480px; height: 480px; left:-180px; bottom:-160px; border-radius:50%; opacity:.25; }
`;

const Music = () => {
  const { t } = useI18n();
  return (
    <Section id="music">
      <Container>
        <SectionTitle>{t("music_title")}</SectionTitle>
        <VideoFrame>
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/kpH8uu1QYJU?rel=0`}
            title="Koombia Mate — video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </VideoFrame>
      </Container>
    </Section>
  );
};

const Video = () => {
  const { t } = useI18n();
  return (
    <Section id="video">
      <Container>
        <SectionTitle>Video</SectionTitle>
        <VideoFrame>
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/kpH8uu1QYJU?rel=0`}
            title="Koombia Mate — video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </VideoFrame>
      </Container>
    </Section>
  );
};

const Manifesto = () => {
  const { t } = useI18n();
  return (
    <Section id="manifesto">
      <Container>
        <SectionTitle>{t("manifesto_title")}</SectionTitle>
        <ManifestoBox>
          <p>{t("manifesto_body")}</p>
        </ManifestoBox>
      </Container>
    </Section>
  );
};

const Newsletter = () => {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const submit = (e) => {
    e.preventDefault();
    alert(`(Demo) Capturado: ${email} — Integra aquí Substack/Beehiiv/API`);
    setEmail("");
  }
  return (
    <Section>
      <Container>
        <SectionTitle>{t("newsletter_title")}</SectionTitle>
        <p style={{opacity:.9, marginTop:"-6px"}}>{t("newsletter_desc")}</p>
        <Form onSubmit={submit}>
          <input
            type="email"
            required
            placeholder={t("newsletter_placeholder")}
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />
          <button type="submit">{t("newsletter_cta")}</button>
        </Form>
      </Container>
    </Section>
  );
};

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <Foot id="contact">
      <Container>
        <div className="grid">
          <div>
            <strong>KOOMBIA MATE</strong>
            <p style={{opacity:.8, marginTop:6}}>Bookings / collabs: <a href="mailto:contact@koombiamate.com">contact@koombiamate.com</a></p>
          </div>
          <div className="links">
            <a href="https://youtube.com/@koombiamate" target="_blank" rel="noreferrer">YouTube</a>
            <a href="#" target="_blank" rel="noreferrer">Spotify</a>
            <a href="https://www.instagram.com/koombiamate/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://soundcloud.com/koombiamate" target="_blank" rel="noreferrer">SoundCloud</a>
          </div>
        </div>
        <hr/>
        <small style={{opacity:.7}}>© {year} Koombia Mate. All rights reserved.</small>
      </Container>
    </Foot>
  );
};

// ===== Styled blocks =====
const Section = styled.section`
  padding: 3.5rem 0;
`;

const SectionTitle = styled.h2`
  font-size: clamp(1.4rem, 2.6vw, 2rem);
  font-weight: 900; letter-spacing: .5px; margin: 0 0 1rem;
`;

const VideoFrame = styled.div`
  position: relative; width: 100%; aspect-ratio: 16/9; border-radius: ${theme.radii.xl}; overflow: hidden;
  border: 1px solid ${theme.colors.border}; background: #111;
`;

const ManifestoBox = styled.div`
  border: 1px solid ${theme.colors.border}; background: ${theme.colors.muted};
  padding: 1.2rem; border-radius: ${theme.radii.xl}; max-width: 70ch;
`;

const Form = styled.form`
  display: flex; gap: .6rem; margin-top: .8rem; flex-wrap: wrap;
  input{ flex: 1 1 260px; background: #101010; border: 1px solid ${theme.colors.border}; color: #fff; padding: .8rem 1rem; border-radius: ${theme.radii.xl}; }
  button{ background: ${theme.colors.green}; color: #fff; font-weight: 800; padding: .8rem 1.1rem; border-radius: ${theme.radii.xl}; border: none; cursor: pointer; }
`;

const Foot = styled.footer`
  border-top: 1px solid ${theme.colors.border}; padding: 2rem 0; background: #0B0B0B;
  .grid{ display:grid; gap: 1rem; grid-template-columns: 1fr; }
  .links{ display:flex; gap: .9rem; flex-wrap: wrap; }
  hr{ border: none; border-top: 1px solid ${theme.colors.border}; margin: 1rem 0; }
  @media(min-width: 800px){ .grid{ grid-template-columns: 1fr auto; align-items: center; } }
`;

// ===== Root =====
export default function App() {
  const [lang, setLang] = useState("es");
  const i18n = useMemo(()=>({ lang, setLang, t: (k)=> strings[lang][k] || k }), [lang]);

  useEffect(()=>{
    // Auto-detect language on first load
    const pref = (navigator.language || "").toLowerCase();
    if(pref.startsWith("en")) setLang("en");
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <LangCtx.Provider value={i18n}>
        <Global />
        <Nav />
        <Hero />
        <Music />
        <Video />
        <Manifesto />
        <Newsletter />
        <Footer />
      </LangCtx.Provider>
    </ThemeProvider>
  );
}
