import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { profile, stats, services, skills, jobs, education, projects } from "./data.js";

/* ---------- helpers ---------- */
export function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`rv ${on ? "on" : ""} ${className}`}>{children}</div>;
}

function Counter({ to }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let c = 0;
    const t = setInterval(() => { c++; setV(c); if (c >= to) clearInterval(t); }, 110);
    return () => clearInterval(t);
  }, [to]);
  return <>{v}{v >= to ? "+" : ""}</>;
}

function Typing({ words }) {
  const [txt, setTxt] = useState("");
  useEffect(() => {
    let i = 0, j = 0, del = false, id;
    const tick = () => {
      const w = words[i];
      j += del ? -1 : 1;
      setTxt(w.slice(0, j));
      let d = del ? 35 : 70;
      if (!del && j === w.length) { del = true; d = 1500; }
      else if (del && j === 0) { del = false; i = (i + 1) % words.length; d = 300; }
      id = setTimeout(tick, d);
    };
    tick();
    return () => clearTimeout(id);
  }, [words]);
  return <span className="mono type">&gt; I build <b>{txt}</b><i className="cur" /></span>;
}

const Head = ({ eyebrow, title, sub }) => (
  <div className="head">
    <div className="eyebrow mono">{eyebrow}</div>
    <h2>{title}</h2>
    {sub && <p className="sub">{sub}</p>}
  </div>
);

/* ---------- pages ---------- */
export function Home() {
  return (
    <>
      <header className="hero">
        <div className="blob b1" /><div className="blob b2" />
        <div className="wrap hg">
          <div>
            <span className="badge"><i className="dot" />Open to freelance &amp; full-time roles</span>
            <h1>Hi, I’m <span className="g">{profile.name}</span></h1>
            <Typing words={profile.typing} />
            <p className="lead">{profile.tagline}</p>
            <div className="cta">
              <Link className="btn p" to="/contact">Let’s Work Together →</Link>
              <Link className="btn" to="/projects">View Projects</Link>
              <a className="btn" href={`https://wa.me/${profile.whatsapp}?text=Hi%20Nikhil%2C%20I%20would%20like%20to%20discuss%20a%20project.`} target="_blank" rel="noreferrer">WhatsApp</a>
            </div>
          </div>
          <div className="win">
            <div className="wt"><i /><i /><i /></div>
            <pre className="mono">{`// nikhil.config.js
const developer = {
  name: "${profile.name}",
  role: "${profile.role}",
  experience: 3, // years
  location: "Indore, India",
  stack: ["React", "Next.js",
          "NestJS", "Node.js",
          "MongoDB", "PostgreSQL"],
  openToWork: true,
};`}</pre>
          </div>
        </div>
        <div className="wrap stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}><b><Counter to={s.n} /></b><span>{s.label}</span></div>
          ))}
        </div>
      </header>

      <section className="alt">
        <div className="wrap">
          <Head eyebrow="Explore" title="Explore my portfolio" sub="Jump straight to what you need." />
          <div className="grid">
            {[["👋 About Me", "/about", "My background, education & strengths."], ["🧩 Skills", "/skills", "The full stack I build with."], ["💼 Experience", "/experience", "Where I’ve worked and what I did."], ["🚀 Projects", "/projects", "Products I’ve helped build."]].map(([t, to, d]) => (
              <Reveal key={to}><Link to={to} className="card link"><h3>{t} →</h3><p>{d}</p></Link></Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function About() {
  return (
    <section><div className="wrap">
      <Head eyebrow="01 · About" title="Developer who ships" />
      <Reveal className="about">
        <div>
          <p>I’m a Full Stack Developer from Indore with 3 years of experience. I enjoy learning new systems and solving complex development problems.</p>
          <p>I’ve worked on admin dashboards, role-based CMS, ERP tools, booking platforms and blockchain-backed products. I care about secure authentication, clean REST APIs and responsive interfaces.</p>
          {profile.resume && <a className="btn p" href={profile.resume} download>Download Resume</a>}
        </div>
        <div className="facts">
          <div className="fact">📍 {profile.location}</div>
          <div className="fact">🔐 Auth, 2FA (TOTP) &amp; role-based access</div>
          <div className="fact">🤝 Agile teams · Git · Jira</div>
          {education.map((e) => <div className="fact" key={e.title}>🎓 {e.title} · {e.place} ({e.date})</div>)}
        </div>
      </Reveal>
    </div></section>
  );
}

export function Services() {
  return (
    <section><div className="wrap">
      <Head eyebrow="02 · Services" title="How I can help" sub="From first idea to production-ready delivery." />
      <div className="grid">
        {services.map((s) => (
          <Reveal key={s.title}><div className="card">
            <div className="ico">{s.icon}</div><h3>{s.title}</h3><p>{s.text}</p>
            <ul className="pts">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div></Reveal>
        ))}
      </div>
    </div></section>
  );
}

export function Skills() {
  return (
    <section><div className="wrap">
      <Head eyebrow="03 · Skills" title="Tech stack" sub="Tools I use to build full products." />
      <div className="grid">
        {Object.entries(skills).map(([k, list]) => (
          <Reveal key={k}><div className="card"><h3>{k}</h3><div className="chips">{list.map((x) => <span key={x}>{x}</span>)}</div></div></Reveal>
        ))}
      </div>
    </div></section>
  );
}

export function Experience() {
  return (
    <section><div className="wrap">
      <Head eyebrow="04 · Experience" title="Where I’ve worked" sub="3 years building real products with real teams." />
      <div className="tl">
        {jobs.map((j) => (
          <Reveal key={j.date}><div className="it">
            <small className="mono">{j.date}</small><h3>{j.title}</h3><div className="co">{j.company}</div>
            <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div></Reveal>
        ))}
      </div>
    </div></section>
  );
}

export function Projects() {
  return (
    <section><div className="wrap">
      <Head eyebrow="05 · Projects" title="Featured work" sub="A selection of products I’ve helped build." />
      <div className="grid">
        {projects.map((p) => (
          <Reveal key={p.name}><div className="card pj">
            <div className="ph" data-e={p.emoji} style={{ background: `linear-gradient(135deg,${p.grad})` }}>{p.name}</div>
            <div className="pb">
              <div className="role">{p.role}</div><p>{p.text}</p>
              <div>{p.tags.map((t) => <span className="tag mono" key={t}>{t}</span>)}</div>
              {(p.live || p.code) && <div className="plinks">{p.live && <a href={p.live} target="_blank" rel="noreferrer">Live ↗</a>}{p.code && <a href={p.code} target="_blank" rel="noreferrer">Code ↗</a>}</div>}
            </div>
          </div></Reveal>
        ))}
      </div>
    </div></section>
  );
}

export function Contact() {
  const [f, setF] = useState({ name: "", email: "", msg: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = () => {
    const s = encodeURIComponent(`Project enquiry from ${f.name || "your portfolio"}`);
    const b = encodeURIComponent(`${f.msg}\n\n${f.name}\n${f.email}`);
    window.location.href = `mailto:${profile.email}?subject=${s}&body=${b}`;
  };
  return (
    <section><div className="wrap"><Reveal className="cw">
      <div className="eyebrow mono" style={{ color: "#fff" }}>06 · Contact</div>
      <h2>Let’s build something great</h2>
      <p className="sub">Got a project, freelance gig or role in mind? Send a message and I’ll reply quickly.</p>
      <div className="cf">
        <input placeholder="Your name" value={f.name} onChange={set("name")} aria-label="Name" />
        <input placeholder="Your email" value={f.email} onChange={set("email")} aria-label="Email" />
        <textarea placeholder="Tell me about your project" value={f.msg} onChange={set("msg")} aria-label="Message" />
        <button className="btn white" onClick={send}>Send message ✉</button>
      </div>
      <p className="direct">Or reach me directly: <a href={`mailto:${profile.email}`}>{profile.email}</a> · <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></p>
    </Reveal></div></section>
  );
}
