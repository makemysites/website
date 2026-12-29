"use client";
import { useRef, useState } from "react";
import {
  Columns2,
  LayoutGrid,
  List,
  Monitor,
  Smartphone,
  X,
  ZoomIn,
} from "lucide-react";
import { Picture, ProjectFrame, Star } from "./Artwork";
import { projects, type Project } from "@/lib/studio";
import { stages } from "@/lib/brief";

export function Computer() {
  const modal = useRef<HTMLDialogElement>(null);
  return (
    <div className="computer">
      <button
        type="button"
        aria-haspopup="dialog"
        className="power"
        onClick={() => modal.current?.showModal()}
      >
        <Picture
          name="mac"
          alt=""
          sizes="(max-width: 490px) 76vw, (max-width: 720px) 368px, (max-width: 1470px) 41vw, 590px"
          eager
        />
        <span className="lamp" />
        <svg
          aria-hidden="true"
          className="ray"
          viewBox="0 0 62 67"
          fill="none"
          stroke="currentColor"
          strokeWidth="4.6"
          strokeLinecap="round"
        >
          <path d="M40 39 19 18M50 28 45 5M32 53 5 49" />
        </svg>
        <span className="note">
          <span className="click">Click me!</span>
          <span className="tap">Tap me!</span>
          <span className="visually-hidden"> Open the website planner</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 89 68"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M75 3C87 29 66 37 55 28 42 16 71 11 62 34 55 53 27 59 6 49M17 43 4 49 13 62" />
          </svg>
        </span>
      </button>
      <dialog
        ref={modal}
        className="quick"
        aria-labelledby="quick-title"
        onClick={(e) => {
          if (e.currentTarget === e.target) modal.current?.close();
        }}
      >
        <div className="window-bar">
          <span>
            <Monitor size={19} aria-hidden="true" />
            Website planner
          </span>
          <button
            type="button"
            onClick={() => modal.current?.close()}
            aria-label="Close planner"
          >
            <X />
          </button>
        </div>
        <div className="window-inner">
          <h2 id="quick-title">Where are you starting?</h2>
          <p>Choose one to start your free one-page plan.</p>
          {(Object.keys(stages) as (keyof typeof stages)[]).map((k) => (
            <a
              key={k}
              href={"/brief?stage=" + k}
              onClick={() => modal.current?.close()}
            >
              <Star />
              {stages[k].label}
            </a>
          ))}
        </div>
      </dialog>
    </div>
  );
}

export function Work() {
  const [list, setList] = useState(false);
  return (
    <section className="work wrap" id="work" aria-labelledby="work-title">
      <div className="section-head">
        <h2 id="work-title">Selected work</h2>
        <div className="modes" role="group" aria-label="Project layout">
          <button
            aria-label="Grid view"
            aria-pressed={!list}
            onClick={() => setList(false)}
          >
            <LayoutGrid />
            <span>Grid</span>
          </button>
          <button
            aria-label="List view"
            aria-pressed={list}
            onClick={() => setList(true)}
          >
            <List />
            <span>List</span>
          </button>
        </div>
      </div>
      <div className={list ? "projects as-list" : "projects"}>
        {projects.map((p) => (
          <article key={p.slug}>
            <a href={"/work/" + p.slug}>
              <ProjectFrame project={p} />
              <div className="project-title">
                <h3>{p.name}</h3>
                <span>{p.sector}</span>
              </div>
              <div className="project-text">
                <p>{p.pitch}</p>
                <span className="text-link">View project</span>
              </div>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
export function CaseViewer({ project: p }: { project: Project }) {
  const [mode, setMode] = useState("desktop");
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  const pan = useRef<HTMLDivElement>(null);
  const toggleZoom = () => {
    setZoom((value) => !value);
    requestAnimationFrame(() =>
      pan.current?.scrollTo({ top: 0, left: 0, behavior: "instant" }),
    );
  };
  const phone = mode === "mobile",
    fleet = mode === "fleet";
  const url = phone
    ? p.mobileImage
    : "/press-assets/" + (fleet ? "victor-fleet" : p.img) + ".webp";
  const alt = phone
    ? p.mobileAlt
    : fleet
      ? "Fleet page, showing filters and vehicle cards."
      : p.alt;
  return (
    <section className="viewer" aria-label={"Screenshots of " + p.name}>
      <div className="tool-row">
        <div className="modes" role="group" aria-label="Website view">
          <button
            onClick={() => setMode("desktop")}
            aria-pressed={mode === "desktop"}
          >
            <Monitor />
            Desktop
          </button>
          <button onClick={() => setMode("mobile")} aria-pressed={phone}>
            <Smartphone />
            Mobile
          </button>
          {p.theme === "victor" && (
            <button onClick={() => setMode("fleet")} aria-pressed={fleet}>
              <Columns2 />
              Fleet
            </button>
          )}
        </div>
        <button
          className="enlarge"
          onClick={() => dialog.current?.showModal()}
          aria-haspopup="dialog"
          aria-label="Enlarge screenshot"
        >
          <ZoomIn />
          <span>Enlarge</span>
        </button>
      </div>
      <button
        className="zoom-screen"
        onClick={() => dialog.current?.showModal()}
        aria-label={"Enlarge " + alt}
        aria-haspopup="dialog"
      >
        <ProjectFrame
          key={mode}
          project={p}
          large
          phone={phone}
          fleet={fleet}
        />
      </button>
      <dialog
        className="zoom-dialog"
        onClose={() => setZoom(false)}
        ref={dialog}
        aria-label={p.name + " screenshot"}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="zoom-head">
          <button
            className="scale"
            type="button"
            aria-pressed={zoom}
            onClick={toggleZoom}
          >
            {zoom ? "Fit image" : "Zoom in"}
          </button>
          <a href={url} target="_blank" rel="noreferrer">
            Open full image
          </a>
          <button
            onClick={() => dialog.current?.close()}
            aria-label="Close screenshot"
          >
            <X />
          </button>
        </div>
        <div
          role="region"
          ref={pan}
          aria-label="Screenshot detail"
          tabIndex={zoom ? 0 : -1}
          className={"pan" + (zoom ? " details-on" : "")}
        >
          <img
            className={phone ? "phone-zoom" : ""}
            src={url}
            width={phone ? p.mobileWidth : 1509}
            height={phone ? p.mobileHeight : 728}
            loading="lazy"
            alt={alt}
          />
        </div>
      </dialog>
    </section>
  );
}
