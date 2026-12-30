type ImageSource = `https://${string}` | `/${string}`;

export type CardProps = Readonly<{
  img: ImageSource;
  title: string;
  desc: string;
  url: `https://${string}`;
}>;

export default function Card({ img, title, desc, url }: CardProps) {
  const src = img.startsWith("/")
    ? `${import.meta.env.ASSET_PREFIX}${img}`
    : img;

  return (
    <article className="group overflow-hidden rounded-lg border border-[#484848] bg-[#303030] transition-colors duration-200 hover:border-[#777777]">
      {/* Project image */}
      <figure className="overflow-hidden border-b border-[#484848] bg-[#282828]">
        <img
          src={src}
          alt={`Screenshot of ${title}`}
          className="aspect-video w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </figure>

      {/* Card content */}
      <div className="flex flex-col gap-4 p-5">
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-[#eeeeee]">
            {title}
          </h2>

          <p className="text-sm leading-relaxed text-[#aaaaaa]">
            {desc}
          </p>
        </div>

        <div className="flex justify-end border-t border-[#484848] pt-4">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[#555555] bg-[#353535] px-3 py-2 text-xs font-medium text-[#eeeeee] transition-all duration-200 hover:border-[#888888] hover:bg-[#414141] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#aaaaaa]"
          >
            View Project
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}
