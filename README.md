# Portfolio

## Design
Charcoal blue with cyan accents, glass panels, Sora headings and IBM Plex Sans text.
Order: hero, about, skills, projects, GitHub, education, certifications, contact.

## Structure
    src/data.js          all personal info, skills, projects, social links
    src/components/      Hero (+nav), Sections, Contact, ui
    public/resume.pdf    add your resume here
    GITHUB_PROFILE_README.md

## Run (Node 18+)
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/

## Deploy on Vercel
1. Create a GitHub repo (e.g. `portfolio`), then:
       git init && git add . && git commit -m "Portfolio"
       git branch -M main
       git remote add origin https://github.com/dvermabsr2004/portfolio.git
       git push -u origin main
2. vercel.com > Add New Project > import the repo > Framework: Vite > Deploy.

## Connect repositories
Public repos appear automatically under GitHub activity. To feature one, add an entry to `projects` in `src/data.js` with its `repo` and `demo` URLs.

## Profile README
Create a public repo named exactly `dvermabsr2004`, add `README.md`, and paste in GITHUB_PROFILE_README.md.
