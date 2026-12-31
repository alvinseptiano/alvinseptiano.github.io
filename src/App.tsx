import "./App.css";
import Projects from "./components/Projects";

const skillGroups = [
  {
    title: "TOOLS & INFRASTRUCTURE",
    skills: ["Linux", "Git", "Docker", "CI/CD"],
  },
  {
    title: "WEB DEVELOPMENT",
    skills: ["React", "TypeScript", "PostgreSQL"],
  },
  {
    title: "PROGRAMMING",
    skills: ["Go", "Zig"],
  },
  {
    title: "GAME DEVELOPMENT",
    skills: ["Godot", "Raylib"],
  },
];

const education = [
  {
    institution: "Pamulang University",
    degree: "Bachelor's Degree",
    period: "2020 — 2025",
  },
  {
    institution: "LPIA",
    degree: "English Course",
    period: "2015",
  },
];

const pastJob = [
  {
    company: "Duta Nusantara",
    role: "3D Designer",
    period: "2018-2019",
  },
];

function Skills() {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between border-b border-[#484848] pb-4">
        <h2 className="text-xl font-semibold text-[#eeeeee]">
          Skills & Technologies
        </h2>

        <span className="text-xs tracking-widest text-[#888888]">
          {String(
            skillGroups.reduce(
              (total, group) => total + group.skills.length,
              0,
            ),
          ).padStart(2, "0")}{" "}
          SKILLS
        </span>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.title} className="space-y-3">
            <h3 className="text-[10px] tracking-[0.2em] text-[#888888]">
              {group.title}
            </h3>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-[#414141] bg-[#2d2d2d] px-3 py-2 text-sm text-[#cccccc] transition-colors hover:border-[#777777] hover:text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between border-b border-[#484848] pb-4">
        <h2 className="text-xl font-semibold text-[#eeeeee]">Education</h2>

        <span className="text-xs tracking-widest text-[#888888]">
          {String(education.length).padStart(2, "0")} EDUCATIONS
        </span>
      </div>

      <div className="space-y-0">
        {education.map((item, _) => (
          <div
            key={item.institution}
            className="flex flex-col justify-between gap-2 border-b border-[#383838] py-5 sm:flex-row sm:items-center"
          >
            <div className="space-y-1">
              <h3 className="text-base font-medium text-[#eeeeee]">
                {item.institution}
              </h3>

              <p className="text-sm text-[#888888]">{item.degree}</p>
            </div>

            <span className="text-xs tracking-widest text-[#888888]">
              {item.period}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function PastJob() {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between border-b border-[#484848] pb-4">
        <h2 className="text-xl font-semibold text-[#eeeeee]">Past Job</h2>

        <span className="text-xs tracking-widest text-[#888888]">
          {String(pastJob.length).padStart(2, "0")} JOBS
        </span>
      </div>

      <div className="space-y-0">
        {pastJob.map((item, _) => (
          <div
            key={item.company}
            className="flex flex-col justify-between gap-2 border-b border-[#383838] py-5 sm:flex-row sm:items-center"
          >
            <div className="space-y-1">
              <h3 className="text-base font-medium text-[#eeeeee]">
                {item.company}
              </h3>
            </div>
            <span className="text-xs tracking-widest text-[#888888]">
              {item.role}
            </span>
            <span className="text-xs tracking-widest text-[#888888]">
              {item.period}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <main className="hazard-background min-h-screen text-[#eeeeee]">
      <div className="mx-auto flex max-w-5xl flex-col gap-20 px-6 py-12 md:px-12 md:py-16">
        {/* Introduction */}
        <section className="flex flex-col items-center gap-8 sm:flex-row">
          <img
            src="/profile_picture.png"
            alt="Profile picture"
            className="aspect-square w-36 shrink-0 rounded-full border border-[#484848] object-cover sm:w-44"
          />

          <div className="space-y-4 text-center sm:text-left">
            <p className="text-xs tracking-[0.25em] text-[#888888]">
              PERSONAL PORTFOLIO
            </p>

            <h1 className="text-2xl font-bold tracking-tight md:text-5xl">
              Hey, It's me. Yes
            </h1>

            <p className="max-w-lg text-sm leading-7 text-[#aaaaaa]">
              My name is <b>Alvin Septiano</b>, Welcome to my portfolio. Here
              you'll find some of my projects, skills, and things I've been
              working on.
            </p>
          </div>
        </section>

        {/* Projects */}
        <Projects />

        {/* Skills */}
        <Skills />

        <Education />

        <PastJob />

        {/* Footer */}
        <footer className="flex flex-col items-center justify-between gap-3 border-t border-[#484848] pt-6 text-xs text-[#888888] sm:flex-row">
          <span>© {new Date().getFullYear()} — All rights reserved.</span>
          <span className="tracking-widest">
            BUILT WITH REACT & TAILWIND CSS
          </span>
        </footer>
      </div>
    </main>
  );
}
