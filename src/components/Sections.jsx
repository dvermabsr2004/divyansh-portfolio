import { useEffect, useState } from "react";
import { Shield, Briefcase, Leaf, Github, ExternalLink } from "lucide-react";
import { Section, Card } from "./ui";
import { profile, skills, projects, education, credentials } from "../data";

const icons = { shield: Shield, brief: Briefcase, leaf: Leaf };
export const About = () => (
  <Section id="about" title="About me">
    <div className="max-w-2xl space-y-4 leading-relaxed">{profile.about.map((p) => <p key={p}>{p}</p>)}</div>
  </Section>
);
export const Skills = () => (
  <Section id="skills" title="Skills and technologies">
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Object.entries(skills).map(([group, list]) => (
        <Card key={group}><h3 className="mb-3">{group}</h3>
          <ul className="space-y-2">{list.map(([n, level]) => <li key={n} className="flex justify-between gap-3"><span>{n}</span><span className="text-sm text-cyan-300/80 text-right">{level}</span></li>)}</ul>
        </Card>
      ))}
    </div>
  </Section>
);
export const Projects = () => (
  <Section id="projects" title="Projects">
    <div className="grid md:grid-cols-2 gap-5">
      {projects.map((p) => {
        const Icon = icons[p.icon] || Github;
        return (
          <Card key={p.name} className="flex flex-col gap-3">
            <Icon className="text-cyan-300" size={36} />
            <h3 className="text-2xl">{p.name}</h3><p className="text-sm text-emerald-300">{p.status}</p>
            <p className="grow">{p.text}</p>
            <ul className="flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="text-sm px-2 py-1 rounded bg-blue-400/10">{t}</li>)}</ul>
            <div className="flex gap-3">
              {p.repo && <a className="btn" href={p.repo} target="_blank" rel="noreferrer"><Github size={18} />Code</a>}
              {p.demo && <a className="btn" href={p.demo} target="_blank" rel="noreferrer"><ExternalLink size={18} />Live demo</a>}
            </div>
          </Card>
        );
      })}
    </div>
  </Section>
);

function Widget({ src, alt }) {
  const [failed, setFailed] = useState(false);
  return <div className="glass p-4 overflow-x-auto">{failed
    ? <p>{alt} couldn't load. <a className="underline" href={`https://github.com/${profile.github}`}>View it on GitHub</a>.</p>
    : <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className="w-full min-w-72" />}</div>;
}
export function GitHubActivity() {
  const u = profile.github;
  const [repos, setRepos] = useState(null);
  useEffect(() => {
    fetch(`https://api.github.com/users/${u}/repos?sort=updated&per_page=6`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setRepos).catch(() => setRepos([]));
  }, [u]);
  return (
    <Section id="github" title="GitHub activity">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="md:col-span-2"><Widget alt="Contribution graph" src={`https://ghchart.rshah.org/22d3ee/${u}`} /></div>
        <Widget alt="GitHub statistics" src={`https://github-readme-stats.vercel.app/api?username=${u}&show_icons=true&theme=tokyonight&hide_border=true`} />
        <Widget alt="Most used languages" src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${u}&layout=compact&theme=tokyonight&hide_border=true`} />
      </div>
      <h3 className="text-xl my-5">Recently updated repositories</h3>
      {!repos ? <p>Loading repositories…</p> : !repos.length ? <p>No repositories to show right now. <a className="underline" href={`https://github.com/${u}`}>Visit my GitHub</a>.</p> :
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{repos.map((r) => (
          <a key={r.id} href={r.html_url} target="_blank" rel="noreferrer" className="glass p-4 break-words">
            <strong className="text-white">{r.name}</strong><p className="text-sm">{r.description}</p><p className="text-sm text-cyan-300">{r.language}</p>
          </a>))}</div>}
    </Section>
  );
}
export const Education = () => (
  <>
    <Section id="education" title="Education">
      <ol className="border-l border-cyan-400/40 space-y-8 pl-6">{education.map((e) => (
        <li key={e.title} className="relative"><span className="absolute -left-[31px] top-1.5 size-3 rounded-full bg-cyan-300" />
          <h3 className="text-xl">{e.title}</h3><p>{e.place}</p><p className="text-slate-400">{e.when}</p></li>))}</ol>
    </Section>
    <Section id="certifications" title="Certifications and achievements">
      <div className="grid md:grid-cols-2 gap-4">{credentials.map((c) => <Card key={c.title}><h3>{c.title}</h3><p>{c.by}, {c.when}</p></Card>)}</div>
    </Section>
  </>
);
