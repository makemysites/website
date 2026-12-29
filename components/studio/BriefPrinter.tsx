"use client";
import { Printer } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { goals, stages, normalizeSite, signature } from "@/lib/brief";
import { whatsapp } from "@/lib/studio";

function ChoiceGroup<T extends string>({
  name,
  title,
  options,
  value,
  onChange,
}: {
  name: string;
  title: string;
  options: Record<T, { label: string }>;
  value: T;
  onChange: (key: T) => void;
}) {
  return (
    <fieldset>
      <legend>{title}</legend>
      <div className={"choices choices-" + name}>
        {(Object.keys(options) as T[]).map((key) => (
          <label className="choice" key={key}>
            <input
              type="radio"
              name={name}
              value={key}
              checked={value === key}
              onChange={() => onChange(key)}
            />
            <span>{options[key].label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function BriefPrinter() {
  const [stage, setStage] = useState<keyof typeof stages>("first");
  const [goal, setGoal] = useState<keyof typeof goals>("enquire");
  const [business, setBusiness] = useState("");
  const [site, setSite] = useState("");
  const [error, setError] = useState(false);
  const [status, setStatus] = useState("");
  const [reviewed, setReviewed] = useState(false);
  const sheet = useRef<HTMLElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const details = useRef<HTMLDetailsElement>(null);
  const urlField = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get("stage");
    if (key && Object.prototype.hasOwnProperty.call(stages, key))
      setStage(key as keyof typeof stages);
  }, []);
  const current = goals[goal];
  const starting = stages[stage];
  const title = business.trim() || "Your website plan";
  const siteUrl = stage === "first" ? "" : normalizeSite(site);
  const text = [
    "Website project plan",
    title,
    "",
    "Starting point: " + starting.label,
    "Customer action: " + current.label,
    ...(siteUrl ? ["Existing link: " + siteUrl] : []),
    "",
    "Suggested pages",
    current.pages,
    "",
    "What your customer will do",
    ...current.flow.map((v, i) => i + 1 + ". " + v),
    "",
    "How to design for it",
    current.decision,
    "",
    "What to bring",
    starting.bring,
    "",
    "Before launch",
    current.check,
    "",
    signature,
  ].join("\n");
  function validate() {
    if (siteUrl !== null) return true;
    setError(true);
    if (details.current) details.current.open = true;
    requestAnimationFrame(() => urlField.current?.focus());
    return false;
  }
  function review(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setReviewed(true);
    requestAnimationFrame(() => {
      const receipt = sheet.current;
      if (!receipt) return;
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      receipt.focus({ preventScroll: true });
      receipt.parentElement?.scrollIntoView({
        block: "start",
        behavior: reduce ? "auto" : "smooth",
      });
      if (!reduce) {
        receipt.animate?.(
          [{ transform: "translateY(-7px)" }, { transform: "translateY(0)" }],
          { duration: 240, easing: "ease-out" },
        );
      }
    });
    setStatus("Your plan is ready to save or share.");
  }
  function editAnswers() {
    setReviewed(false);
    setStatus("");
    const selected = form.current?.querySelector<HTMLInputElement>(
      'input[name="stage"]:checked',
    );
    requestAnimationFrame(() => {
      selected?.focus({ preventScroll: true });
      form.current?.scrollIntoView({ block: "start" });
    });
  }
  async function copy() {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Plan copied.");
    } catch {
      const node = sheet.current;
      const selection = window.getSelection();
      if (node && selection) {
        const range = document.createRange();
        range.selectNodeContents(node);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setStatus(
        "Plan selected. Use your device’s copy command or choose Download text.",
      );
    }
  }
  function download() {
    if (!validate()) return;
    const url = URL.createObjectURL(
      new Blob([text + "\n"], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "MakeMySites-project-brief.txt";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 2000);
    setStatus("Text download started.");
  }
  return (
    <div className="workspace" data-reviewed={reviewed}>
      <form
        ref={form}
        id="brief-form"
        onSubmit={review}
        onChange={() => {
          setStatus("");
          setReviewed(false);
        }}
      >
        <ChoiceGroup
          name="stage"
          title="What do you need?"
          options={stages}
          value={stage}
          onChange={(s) => {
            setStage(s);
            setError(false);
          }}
        />
        <ChoiceGroup
          name="goal"
          title="What should customers do?"
          options={goals}
          value={goal}
          onChange={setGoal}
        />
        <details className="optional-details" ref={details}>
          <summary>
            {stage === "first"
              ? "Add your business name"
              : "Add a name or website link"}
            <small> (optional)</small>
          </summary>
          <div className="field">
            <label htmlFor="business">Business name</label>
            <input
              type="text"
              id="business"
              value={business}
              onChange={(e) => setBusiness(e.target.value)}
              maxLength={72}
              autoComplete="organization"
            />
          </div>
          {stage !== "first" && (
            <div className="field">
              <label htmlFor="site">Current site or preview</label>
              <input
                id="site"
                ref={urlField}
                type="text"
                inputMode="url"
                maxLength={260}
                autoComplete="url"
                autoCapitalize="none"
                placeholder="yourbusiness.in"
                value={site}
                onChange={(e) => {
                  setSite(e.target.value);
                  setError(false);
                }}
                aria-invalid={error || undefined}
                aria-describedby={error ? "site-error" : undefined}
              />
              {error && (
                <p id="site-error" className="error" role="alert">
                  Enter a web address such as yourbusiness.in, or leave this
                  blank.
                </p>
              )}
            </div>
          )}
        </details>
        <button className="button blue-btn" type="submit">
          <Printer aria-hidden="true" size={22} />
          See my website plan
        </button>
        <p className="privacy">
          Your answers stay here until you choose to share them.
        </p>
      </form>
      <div className="press-bed">
        <div className="preview-tools">
          <span>{reviewed ? "Your plan" : "Live preview"}</span>
          <button type="button" className="text-link" onClick={editAnswers}>
            Edit my answers
          </button>
        </div>
        <div className="slot" aria-hidden="true" />
        <article
          className="receipt"
          id="receipt"
          tabIndex={-1}
          ref={sheet}
          aria-labelledby="r-title"
        >
          <div className="receipt-brand">
            MakeMySites.
            <Printer aria-hidden="true" size={22} />
          </div>

          <h2 id="r-title">{title}</h2>
          <dl>
            <div>
              <dt>Starting point</dt>
              <dd>{starting.label}</dd>
            </div>
            <div>
              <dt>Customer action</dt>
              <dd>{current.label}</dd>
            </div>
            {siteUrl && (
              <div>
                <dt>Existing link</dt>
                <dd>{siteUrl}</dd>
              </div>
            )}
          </dl>
          <h3>Suggested pages</h3>
          <p>{current.pages}</p>
          <h3>What your customer will do</h3>
          <ol>
            {current.flow.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
          <h3>How to design for it</h3>
          <p>{current.decision}</p>
          <h3>What to bring</h3>
          <p>{starting.bring}</p>
          <h3>Before launch</h3>
          <p>{current.check}</p>
          <p className="receipt-end">{signature}</p>
        </article>
        <div className="takeaway">
          <a
            className="button dark-btn"
            href={whatsapp(
              "Hi Abhinay, I’d like to discuss this website.\n\n" + text,
            )}
            onClick={(e) => {
              if (!validate()) e.preventDefault();
            }}
          >
            Discuss on WhatsApp
          </a>
          <button
            type="button"
            className="button outline"
            onClick={() => {
              if (validate()) window.print();
            }}
          >
            Print / Save PDF
          </button>
          <div className="text-tools">
            <button type="button" onClick={copy}>
              Copy text
            </button>
            <button type="button" onClick={download}>
              Download text
            </button>
          </div>
          <p role="status" className="feedback">
            {status}
          </p>
        </div>
      </div>
    </div>
  );
}
