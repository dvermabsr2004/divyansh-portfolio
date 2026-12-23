import { useState } from "react";
import { Mail, Linkedin, Github, Instagram } from "lucide-react";
import { Section } from "./ui";
import { profile } from "../data";

export default function Contact() {
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const err = {};
    if (d.name.trim().length < 2) err.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(d.email)) err.email = "Enter a valid email address.";
    if (d.message.trim().length < 10) err.message = "Write at least 10 characters.";
    setErrors(err);
    const ok = !Object.keys(err).length;
    setSent(ok);
    if (ok) location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio message from " + d.name)}&body=${encodeURIComponent(d.message + "\n\nReply to: " + d.email)}`;
  };
  const social = [[Mail, "Email", `mailto:${profile.email}`], [Linkedin, "LinkedIn", profile.linkedin], [Github, "GitHub", `https://github.com/${profile.github}`], [Instagram, "Instagram", profile.instagram]];
  return (
    <Section id="contact" title="Contact">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="flex flex-col items-start gap-3">{social.filter((s) => s[2]).map(([Icon, label, url]) => <a key={label} className="btn" href={url} target="_blank" rel="noreferrer"><Icon size={18} />{label}</a>)}</div>
        <form noValidate onSubmit={submit} className="glass p-6 space-y-4">
          {["name", "email", "message"].map((f) => {
            const Tag = f === "message" ? "textarea" : "input";
            return <label key={f} className="block capitalize">{f}
              <Tag name={f} type={f === "email" ? "email" : "text"} rows={5} className="field mt-1 normal-case" aria-invalid={!!errors[f]} />
              <span className="text-sm text-rose-300 normal-case">{errors[f]}</span></label>;
          })}
          <button className="btn btn-main">Open email draft</button>
          <p role="status">{sent && `Send the draft from your email app. If none opened, write to ${profile.email}.`}</p>
        </form>
      </div>
    </Section>
  );
}
