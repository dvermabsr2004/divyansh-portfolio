import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { profile } from "../data";

const links = ["about", "skills", "projects", "github", "education", "contact"];
export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-20 glass !rounded-none">
      <div className="max-w-5xl mx-auto px-5 py-4 flex justify-between items-center">
        <a href="#top" className="font-bold text-white">{profile.name}</a>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        <div className={`${open ? "flex" : "hidden"} md:flex absolute md:static top-full inset-x-0 flex-col md:flex-row gap-5 p-5 md:p-0 bg-[#0b0f16] md:bg-transparent capitalize`}>
          {links.map((l) => <a key={l} href={`#${l}`} onClick={() => setOpen(false)} className="hover:text-cyan-300">{l}</a>)}
        </div>
      </div>
    </nav>
  );
}

function useTyping(words) {
  const still = useReducedMotion();
  const [s, set] = useState({ i: 0, n: 0, del: false });
  const word = words[s.i];
  useEffect(() => {
    if (still) return;
    const t = setTimeout(() => {
      if (!s.del && s.n === word.length) set({ ...s, del: true });
      else if (s.del && s.n === 0) set({ i: (s.i + 1) % words.length, n: 0, del: false });
      else set({ ...s, n: s.n + (s.del ? -1 : 1) });
    }, !s.del && s.n === word.length ? 1400 : s.del ? 35 : 70);
    return () => clearTimeout(t);
  }, [s, word, words, still]);
  return still ? words[0] : word.slice(0, s.n);
}

export function Hero() {
  const typed = useTyping(profile.roles);
  const [note, setNote] = useState("");
  const download = async () => {
    try {
      const r = await fetch(profile.resume, { method: "HEAD" });
      if (!r.ok || !r.headers.get("content-type")?.includes("pdf")) throw new Error();
      const a = document.createElement("a");
      a.href = profile.resume; a.download = "Divyansh-Verma-Resume.pdf"; a.click();
      setNote("");
    } catch { setNote("The resume isn't available right now. Please email me for a copy."); }
  };
  return (
    <header id="top" className="relative min-h-[85vh] flex items-center">
      <motion.div aria-hidden className="grid-bg absolute inset-0 -z-10" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 6, repeat: Infinity }} />
      <div>
        <h1 className="text-5xl md:text-7xl leading-tight">{profile.name}</h1>
        <p className="mt-4 text-xl md:text-2xl text-cyan-300 min-h-8" aria-label={profile.roles.join(", ")}>{typed}<span aria-hidden>|</span></p>
        <p className="mt-6 max-w-xl text-lg">{profile.tagline}</p>
        <p className="mt-2 max-w-xl text-slate-400">{profile.heroLine}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn btn-main" href="#projects">Explore projects</a>
          <button className="btn" onClick={download}><Download size={18} />Download resume</button>
          <a className="btn" href="#contact">Contact me</a>
        </div>
        <p role="status" className="mt-3 text-amber-300">{note}</p>
      </div>
    </header>
  );
}
