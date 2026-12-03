import { useEffect, useState } from "react";
import { NavLink, Link, Routes, Route, useLocation } from "react-router-dom";
import { profile } from "./data.js";
import { Home, About, Services, Skills, Experience, Projects, Contact } from "./pages.jsx";

const links = [["/", "Home"], ["/about", "About"], ["/services", "Services"], ["/skills", "Skills"], ["/experience", "Experience"], ["/projects", "Projects"], ["/contact", "Contact"]];

export default function App() {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem("theme") || ""; } catch { return ""; } });
  const [open, setOpen] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => { window.scrollTo(0, 0); setOpen(false); }, [pathname]);
  useEffect(() => {
    if (theme) document.documentElement.setAttribute("data-theme", theme);
    try { theme && localStorage.setItem("theme", theme); } catch {}
  }, [theme]);
  useEffect(() => {
    const f = () => { const h = document.documentElement.scrollHeight - innerHeight; setPct(h > 0 ? (scrollY / h) * 100 : 0); };
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  const toggle = () => {
    const dark = theme ? theme === "dark" : matchMedia("(prefers-color-scheme:dark)").matches;
    setTheme(dark ? "light" : "dark");
  };

  return (
    <>
      <div id="bar" style={{ width: pct + "%" }} />
      <nav><div className="wrap nav">
        <Link className="logo mono" to="/">&lt;<b>Nikhil</b> /&gt;</Link>
        <div className={`links ${open ? "open" : ""}`}>
          {links.map(([to, l]) => <NavLink key={to} to={to} end={to === "/"}>{l}</NavLink>)}
        </div>
        <div className="r">
          <button className="ic" onClick={toggle} aria-label="Toggle theme">◐</button>
          <Link className="btn p hide-sm" to="/contact">Hire Me</Link>
          <button className="ic menu" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
        </div>
      </div></nav>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <footer>
        <div className="soc">
          {profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
        © {new Date().getFullYear()} {profile.name} · Built with React &amp; Vite
      </footer>
    </>
  );
}
