// Edit this file to update the whole site.
export const profile = {
  name: "Divyansh Verma",
  github: "dvermabsr2004",
  email: "dvermabsr2004@gmail.com",
  linkedin: "https://www.linkedin.com/in/divyansh-verma-a353793a6/",
  instagram: "", // paste your profile URL to show it
  resume: "/resume.pdf", // put the file in public/
  tagline: "Building the Web. Exploring AI. Securing the Digital World.",
  roles: ["Cybersecurity Enthusiast", "Digital Forensics Explorer", "Web Developer", "Full Stack Developer"],
  heroLine: "MCA at IIMT University, looking for internship, research and job opportunities.",
  about: [
    "I'm a Computer Applications postgraduate student passionate about building modern web applications and AI-powered solutions. I enjoy transforming ideas into practical projects through clean code, creative thinking, and continuous learning. My interests include Full-Stack Development, Artificial Intelligence, Machine Learning, Cybersecurity, Digital Forensics, and UI/UX Design. I'm always exploring new technologies and building innovative solutions to real-world problems.",
  ],
};
// [skill, level]. The level is optional.
export const skills = {
  "Programming Languages": [["Python"], ["JavaScript"], ["PHP"], ["C"], ["Java"]],
  "Cybersecurity": [["Kali Linux"], ["Nmap"], ["Wireshark"]],
  "Digital Forensics": [["Autopsy", "Practice"], ["Forensics concepts", "Learning"]],
  "Development": [["HTML/CSS"], ["React"], ["Node.js"], ["Flask"], ["MySQL"]],
  "AI & Machine Learning": [["Ollama", "Project use"], ["scikit-learn TF-IDF", "Learning"]],
  "Tools & Platforms": [["Linux", "Learning"], ["Virtual machines", "Practice"]],
};
export const projects = [
  { name: "FloraDex", icon: "leaf", status: "Team project, IIMTU Biothon 2026 (team leader)", repo: "https://github.com/dvermabsr2004/FloraDex", demo: "https://flora-dex-weld.vercel.app/",
    text: "A plant discovery app: scan a real plant to identify it, answer an observation question and unlock it in your own Dex.",
    tech: ["React", "TypeScript", "Vite", "FastAPI", "Pl@ntNet API", "Supabase"] },
  { name: "T.R.A.C.E.", icon: "shield", status: "Ongoing", repo: "https://github.com/dvermabsr2004/TRACE", demo: "",
    text: "A safety layer between an AI agent and its tools. It checks every tool call against policy before it runs, holds risky ones for human approval and keeps a hash-chained audit log. Tested on simulated attacks.",
    tech: ["Python", "Flask", "SQLite", "JavaScript", "Ollama"] },
  { name: "SmartHire", icon: "brief", status: "In development", repo: "", demo: "",
    text: "My MCA final-year project: a career platform being built for resume analysis, job matching, skill gaps and mock interviews.",
    tech: ["Flask", "MySQL", "scikit-learn", "Chart.js"] },
];
export const education = [
  { title: "MCA, Cyber Security", place: "IIMT University", when: "Current, expected 2028" },
  { title: "BCA", place: "Greater Noida Institute of Management (GNIM)", when: "Completed 2026" },
];
// Add workshops, hackathons and achievements here.
export const credentials = [
  { title: "A-Z Ethical Hacking", by: "One Byte Labs", when: "October 2026" },
  { title: "Be10x Certificate", by: "Be10x", when: "December 2026" },
  { title: "IIMTU Biothon 2026", by: "Team Leader, Team ByteMe", when: "2026" },
];
