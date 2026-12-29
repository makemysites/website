import type { Project } from "@/lib/studio";

export function Brand() {
  return (
    <a className="brand" href="/" aria-label="MakeMySites home">
      <svg aria-hidden="true" width="45" height="34" viewBox="0 0 46 34">
        <path
          fill="currentColor"
          d="M0 34V13C0-1 16-4 23 5 30-4 46-1 46 13V34H35V14C35 8 28.5 8 28.5 14V34H17.5V14C17.5 8 11 8 11 14V34Z"
        />
      </svg>
      MakeMySites
    </a>
  );
}
export function Star() {
  return (
    <svg
      aria-hidden="true"
      className="star"
      viewBox="0 0 32 32"
      width="22"
      height="22"
      stroke="currentColor"
      strokeWidth="6.5"
      strokeLinecap="round"
    >
      <path d="M16 4V28M5.6 10l20.8 12m-20.8 0 20.8-12" />
    </svg>
  );
}

export function ChatIcon() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.7 16.6C-.4 9.3 5.9.4 14.4 2.6 25.9 5.5 22.8 22.7 11 21.5a10 10 0 0 1-4-1.2L2 22l1.7-5.4Z" />
      <path strokeWidth="2.2" d="M8 12h.1m3.9 0h.1m3.9 0h.1" />
    </svg>
  );
}
export function WhatsApp() {
  return (
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M12 1.3a10.6 10.6 0 1 1-5.13 19.9l-5.8 1.5 1.57-5.6A10.6 10.6 0 0 1 12 1.3Zm0 1.9A8.7 8.7 0 0 0 4.55 16.5l.2.35-.97 3.23 3.33-.9.31.19A8.7 8.7 0 1 0 12 3.2Z"
      />
      <path
        d="M9.23 6.96c-.25-.59-.52-.61-.8-.61h-.7c-.28 0-.55.12-.84.42-.33.37-1.12 1.14-1.12 2.75 0 1.62 1.17 3.2 1.36 3.41.16.23 2.3 3.57 5.65 4.88 2.79 1.1 3.41.9 4.33.59.7-.25 1.96-1.07 2.13-1.94.26-1 .26-1.53.16-1.7-.1-.17-.31-.25-.6-.4l-2.46-1.17c-.28-.1-.52-.17-.73.15l-1.1 1.36c-.19.22-.38.24-.73.08a9 9 0 0 1-4.3-3.76c-.18-.29 0-.43.11-.62l.72-.89c.19-.35.18-.52.09-.75Z"
        transform="translate(1.1 1) scale(.9)"
      />
    </svg>
  );
}

// The original screenshots are already encoded in two sizes. No runtime image server needed.
const dimensions: Record<string, [number, number, number]> = {
  "brief-printer": [1402, 1122, 700],
  "victor-home": [1509, 728, 720],
  "victor-fleet": [1509, 728, 720],
  "taxccounts-home": [1512, 729, 720],
  mac: [1180, 944, 680],
  road: [1440, 810, 760],
  glass: [1440, 810, 760],
};
export function Picture({
  name,
  alt,
  sizes,
  eager = false,
  className,
}: {
  name: string;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const [width, height, small] = dimensions[name];
  const sized = ["mac", "road", "glass"].includes(name);
  const path = "/press-assets/" + name;
  const src = path + (sized ? width : "") + ".webp";
  return (
    <img
      className={className}
      alt={alt}
      width={width}
      height={height}
      src={src}
      srcSet={
        (name === "mac" ? path + "400.webp 400w, " : "") +
        path +
        (sized ? small : "-small") +
        ".webp " +
        small +
        "w, " +
        src +
        " " +
        width +
        "w"
      }
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "low"}
      decoding={eager ? "auto" : "async"}
    />
  );
}
export function ProjectFrame({
  project: p,
  large = false,
  phone = false,
  fleet = false,
}: {
  project: Project;
  large?: boolean;
  phone?: boolean;
  fleet?: boolean;
}) {
  return (
    <div className={"frame " + p.theme + (phone ? " phone-frame" : "")}>
      <Picture
        className="scenery"
        name={p.theme === "victor" ? "road" : "glass"}
        alt=""
        sizes={
          large
            ? "(max-width:1450px) 90vw, 1300px"
            : "(max-width:700px) 90vw, 44vw"
        }
      />
      {phone ? (
        <img
          className="device"
          width={p.mobileWidth}
          height={p.mobileHeight}
          src={p.mobileImage}
          alt={p.mobileAlt}
        />
      ) : (
        <span className="site-shot">
          <Picture
            name={fleet ? "victor-fleet" : p.img}
            alt={
              !large
                ? ""
                : fleet
                  ? "Fleet filters on the Victor Mobility website"
                  : p.alt
            }
            sizes={
              large
                ? "(max-width:1450px) 76vw, 1100px"
                : "(max-width:700px) 78vw, 35vw"
            }
            eager={large}
          />
        </span>
      )}
    </div>
  );
}
