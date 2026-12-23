import { Nav, Hero } from "./components/Hero";
import { About, Skills, Projects, GitHubActivity, Education } from "./components/Sections";
import Contact from "./components/Contact";
import { profile } from "./data";

export default function App() {
  return (<>
    <Nav />
    <main className="max-w-5xl mx-auto px-5"><Hero /><About /><Skills /><Projects /><GitHubActivity /><Education /><Contact /></main>
    <footer className="text-center py-8 text-slate-400">© {new Date().getFullYear()} {profile.name}</footer>
  </>);
}
