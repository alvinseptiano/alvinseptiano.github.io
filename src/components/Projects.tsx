import { useState } from "react";
import type { CardProps } from "./Card";
import ProjectRow from "./ProjectRow";

const projects: readonly CardProps[] = [
  {
    img: "/migration.png",
    title: "Migration",
    desc: "A short description of your project",
    url: "https://migration-rouge-three.vercel.app/",
  },
  {
    img: "/trigonometry.png",
    title: "Trigonometry",
    desc: "Simple trigonometry app",
    url: "https://trigonometry-nine.vercel.app/",
  },
  {
    img: "/shop.webp",
    title: "Online Shop",
    desc: "A small e-commerce site",
    url: "https://example.com/shop",
  },
  {
      img: "/shop.webp",
      title: "Online Shop",
      desc: "A small e-commerce site",
      url: "https://example.com/shop",
    },
  // Add more projects here
];

export default function Projects() {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section className="space-y-2">
      <div className="mb-8 flex items-center justify-between border-b border-[#484848] pb-4">
        <h1 className="text-xl font-semibold tracking-tight text-[#eeeeee]">
          Projects
        </h1>

        <span className="text-xs tracking-widest text-[#888888]">
          {String(projects.length).padStart(2, "0")} ENTRIES
        </span>
      </div>

      {visibleProjects.map((project) => (
        <ProjectRow key={project.url} {...project} />
      ))}

      {projects.length > 3 && (
        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="mt-4 w-full rounded-md border border-[#414141] py-3 text-sm text-[#aaaaaa] transition-colors hover:border-[#777777] hover:text-white"
        >
          {showAll ? "Show Less ↑" : "Show More ↓"}
        </button>
      )}
    </section>
  );
}
// import type { CardProps } from "./Card";
// import ProjectRow from "./ProjectRow";
//
// const projects: readonly CardProps[] = [
//   {
//     img: "/migration.png",
//     title: "Migration",
//     desc: "A short description of your project",
//     url: "https://migration-rouge-three.vercel.app/",
//   },
//   {
//     img: "/portfolio.webp",
//     title: "Portfolio",
//     desc: "My personal website",
//     url: "https://example.com",
//   },
//   {
//     img: "/shop.webp",
//     title: "Online Shop",
//     desc: "A small e-commerce site",
//     url: "https://example.com/shop",
//   },
// ];
//
// export default function Projects() {
//   return (
//     <section className="space-y-2">
//       <div className="mb-8 flex items-center justify-between border-b border-[#484848] pb-4">
//         <h1 className="text-xl font-semibold tracking-tight text-[#eeeeee]">
//           Alvin Septiano
//         </h1>
//
//         <span className="text-xs tracking-widest text-[#888888]">
//           03 ENTRIES
//         </span>
//       </div>
//
//       {projects.map((project) => (
//         <ProjectRow key={project.url} {...project} />
//       ))}
//     </section>
//   );
// }
