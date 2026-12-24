import { ArrowDown, ArrowUp, ArrowUpRight, Download, MapPin } from "lucide-react";
import { Showcase, Gallery } from "./showcase";
import { projects } from "./projects";

const email = "ritikkumarbmki@gmail.com";
const resume = "/ritik-kumar-resume.pdf";

function Header() {
  return (
    <header className="header">
      <a href="#top" className="monogram" aria-label="Ritik Kumar home">RK<span>.</span></a>
      <nav aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href={resume} target="_blank" rel="noopener">Résumé <ArrowUpRight size={15} /></a>
      </nav>
      <a href="#contact" className="pill talk">Let’s talk <ArrowUpRight size={18} /></a>
    </header>
  );
}

function About() {
  return (
    <section id="about" className="about wrap">
      <div>
        <p className="eyebrow">About me</p>
        <h2>Behind the <em>edit.</em></h2>
        <p className="location"><MapPin size={17} /> Delhi, India</p>
      </div>
      <div className="bio">
        <p>I’m Ritik, an AI video creator and editor. I work with businesses and YouTube creators on everything from 30-second ads to animated stories.</p>
        <p>I plan each scene, write prompts and generate footage in Google Flow AI. Then I cut the clips in CapCut, adjusting the timing and transitions until the story feels right.</p>
        <div className="credential">
          <strong>AI Video Creator &amp; Editor</strong><span>March 2026 – Present</span>
          <p>YouTube content production</p>
        </div>
        <div className="credential">
          <strong>Bachelor of Computer Applications</strong><span>2026</span>
          <p>M.S. College, Motihari · First Division</p>
        </div>
        <a href={resume} className="pill" download>Download résumé <Download size={17} /></a>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact">
      <div className="wrap">
        <p className="eyebrow">Contact</p>
        <h2>Let’s <em>talk.</em></h2>
        <a className="email" href={`mailto:${email}`}>{email} <ArrowUpRight /></a>
        <a className="phone" href="tel:+919155887780">+91 91558 87780</a>
        <div className="credit">
          <span>© {new Date().getFullYear()} Ritik Kumar</span>
          <a href="#top">Back to top <ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main id="top">
      <section className="hero" aria-labelledby="name">
        <Header />
        <div className="intro">
          <p className="eyebrow">AI Video Creator &amp; Editor</p>
          <h1 id="name">Ritik Kumar<span>.</span></h1>
          <p className="description">I create AI films, brand promos, and animated stories<br className="desktop-break" /> for YouTube and social media.</p>
          <a href="#work" className="pill">Selected work <ArrowDown size={18} /></a>
        </div>
        <Showcase />
      </section>
      <section id="work" className="work wrap" aria-label="Video portfolio">
        <p className="eyebrow">Portfolio</p>
        <h2>Selected <em>work.</em><sup>{projects.length}</sup></h2>
        <Gallery />
      </section>
      <About />
      <Contact />
    </main>
  );
}