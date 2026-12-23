import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SERVICES, WORK, STEPS, PLANS, FAQ, wa, WHATSAPP } from "./data.js";

// Pointer की जगह के हिसाब से 3D झुकाव
function Tilt({ className = "", children }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 14}deg`);
    e.currentTarget.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -14}deg`);
  };
  const reset = (e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };
  return (
    <div className={`tilt glass ${className}`} onPointerMove={move} onPointerLeave={reset} onPointerUp={reset} onPointerCancel={reset}>
      {children}
    </div>
  );
}

const Section = ({ id, title, sub, children }) => (
  <section id={id}>
    <div className="wrap reveal">
      <h2>{title}</h2>
      {sub && <p className="muted">{sub}</p>}
      {children}
    </div>
  </section>
);

function Showcase() {
  const [i, setI] = useState(0);
  const item = WORK[i];
  return (
    <Section id="work" title="Project showcase" sub="Demo concepts that show our style. These are not client projects.">
      <div className="tabs">
        {WORK.map((w, n) => (
          <button key={w.name} aria-pressed={n === i} onClick={() => setI(n)}>{w.name}</button>
        ))}
      </div>
      <div className="stage">
        <AnimatePresence mode="wait">
          <motion.div key={item.name} initial={{ opacity: 0, rotateY: 35 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0, rotateY: -35 }} transition={{ duration: 0.35 }}>
            <Tilt className="project">
              <div className="screen float" style={{ background: `linear-gradient(135deg, ${item.a}, ${item.b})` }}>
                <b>{item.name}</b><i /><i /><i />
              </div>
              <h3>{item.type}</h3>
              <p className="muted">{item.text}</p>
              <a className="btn ghost" href={wa(`Hi WEBFORGE, I want a website like ${item.name} (${item.type}).`)} target="_blank" rel="noopener">Ask for a similar site</a>
            </Tilt>
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
}

export default function Sections() {
  return (
    <>
      <Section id="services" title="What we build">
        <div className="grid">
          {SERVICES.map(([name, text]) => (
            <Tilt key={name}>
              <h3>{name}</h3>
              <p className="muted">{text}</p>
              <a href={wa(`Hi WEBFORGE, I want a quote for a ${name} website.`)} target="_blank" rel="noopener">Request a quote →</a>
            </Tilt>
          ))}
        </div>
      </Section>
      <Showcase />
      <Section id="process" title="How it works">
        <ol className="grid steps">
          {STEPS.map(([name, text]) => <li key={name}><h3>{name}</h3><p className="muted">{text}</p></li>)}
        </ol>
      </Section>
      <Section id="pricing" title="Starting prices" sub="Your quotation depends on pages and features.">
        <div className="grid">
          {PLANS.map(([name, price, list]) => (
            <Tilt key={name}>
              <h3>{name}</h3>
              <p className="price">{price}</p>
              <ul>{list.map((x) => <li key={x}>{x}</li>)}</ul>
              <a className="btn ghost" href={wa(`Hi WEBFORGE, I am interested in the ${name} plan.`)} target="_blank" rel="noopener">Choose {name}</a>
            </Tilt>
          ))}
        </div>
      </Section>
      <Section id="faq" title="Questions">
        {FAQ.map(([q, a]) => <details key={q} className="glass"><summary>{q}</summary><p className="muted">{a}</p></details>)}
      </Section>
      <Section id="contact" title="Start your project" sub="Message us on WhatsApp with your idea. The online order form comes in Phase 3.">
        <a className="btn" href={wa("Hi WEBFORGE, I want to start a website project.")} target="_blank" rel="noopener">Chat on WhatsApp</a>
        <p className="muted">+{WHATSAPP.slice(0, 2)} {WHATSAPP.slice(2)}</p>
      </Section>
    </>
  );
}
