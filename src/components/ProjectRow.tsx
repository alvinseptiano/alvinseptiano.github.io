import type { CardProps } from "./Card";

export default function ProjectRow({
  img,
  title,
  desc,
  url,
}: CardProps) {
  const src = img.startsWith("/")
    ? `${import.meta.env.ASSET_PREFIX}${img}`
    : img;

  return (
    <article className="group flex flex-col gap-5 rounded-lg border border-[#414141] bg-[#2d2d2d] p-4 transition-colors duration-200 hover:border-[#626262] sm:flex-row sm:items-center">

      {/* Project thumbnail */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full shrink-0 overflow-hidden rounded-md border border-[#484848] bg-[#282828] sm:w-48 md:w-56"
      >
        <img
          src={src}
          alt={`Screenshot of ${title}`}
          className="aspect-video w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </a>

      {/* Project information */}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex items-center gap-3 text-[10px] tracking-[0.2em] text-[#888888]">
          <span>SELECTED PROJECT</span>
          <span className="h-px w-6 bg-[#555555]" />
        </div>

        <h2 className="text-xl font-semibold text-[#eeeeee]">
          {title}
        </h2>

        <p className="text-sm leading-relaxed text-[#aaaaaa]">
          {desc}
        </p>

        <div>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-b border-[#666666] pb-1 text-xs tracking-wider text-[#dddddd] transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#aaaaaa]"
          >
            VIEW PROJECT
            <span>↗</span>
          </a>
        </div>
      </div>

      {/* External link indicator */}
      <span className="hidden self-start text-[#666666] transition-colors group-hover:text-[#aaaaaa] sm:block">
        ↗
      </span>
    </article>
  );
}
