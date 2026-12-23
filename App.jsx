import { Component, lazy, Suspense, useEffect, useState } from "react";
import { motion, AnimatePresence, MotionConfig, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Sections from "./Sections.jsx";
import { NAV } from "./data.js";

gsap.registerPlugin(ScrollTrigger);
const Scene = lazy(() => import("./Scene.jsx")); // 3D code बाद में load होता है

const hasWebGL = () => {
  try { return !!document.createElement("canvas").getContext("webgl2"); }
  catch { return false; }
};
const Fallback = () => <div className="canvas orb" aria-hidden="true" />;

class Safe extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <Fallback /> : this.props.children; }
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [menu, setMenu] = useState(false);
  const [webgl] = useState(hasWebGL);
  const still = !!useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), still ? 0 : 900);
    return () => clearTimeout(t);
  }, [still]);

  useEffect(() => {
    if (still) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.from(el, {
          y: 70, rotateX: 10, opacity: 0, duration: 0.9, ease: "power3.out",
          transformPerspective: 900,
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });
    });
    return () => ctx.revert();
  }, [still]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && (
          <motion.div className="loader" exit={{ opacity: 0 }} role="status">
            <div className="cube"><i /><i /><i /><i /><i /><i /></div>
            <span>Loading WEBFORGE</span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.header initial={{ y: -80 }} animate={{ y: 0 }}>
        <a className="logo" href="#top">WEB<span>FORGE</span></a>
        <button className="menu" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu">{menu ? "✕" : "☰"}</button>
        <nav className={menu ? "open" : ""}>
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}
        </nav>
      </motion.header>

      <main id="top">
        <div className="hero">
          {webgl ? <Safe><Suspense fallback={<Fallback />}><Scene still={still} /></Suspense></Safe> : <Fallback />}
          <motion.div className="wrap headline" initial="hide" animate={loading ? "hide" : "show"} variants={{ show: { transition: { staggerChildren: 0.18 } } }}>
            {["YOUR IDEAS.", "OUR CREATION."].map((line) => (
              <motion.h1 key={line} variants={{ hide: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } }}>{line}</motion.h1>
            ))}
            <p>A website development agency for businesses, shops, schools and gaming teams.</p>
            <a className="btn" href="#contact">START YOUR PROJECT</a>
          </motion.div>
        </div>
        <Sections />
      </main>

      <footer>© {new Date().getFullYear()} WEBFORGE</footer>
    </MotionConfig>
  );
}
