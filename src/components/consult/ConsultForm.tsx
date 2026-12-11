"use client";

import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, FileText, UploadSimple, X } from "@phosphor-icons/react/dist/ssr";
import { business, CTA_LABEL, projectTypes, type ProjectType } from "@/data/business";
import { Confirm } from "@/components/ui/Confirm";

const roles = ["Homeowner", "Builder", "Business"] as const;
const timelines = [
  "As soon as possible",
  "Within 3 months",
  "3 to 6 months",
  "6 months or more",
  "Just planning",
] as const;

type Values = {
  role: (typeof roles)[number] | "";
  company: string;
  name: string;
  phone: string;
  email: string;
  town: string;
  projects: ProjectType[];
  timeline: string;
  message: string;
};

type Errors = Partial<Record<keyof Values, string>>;

// Photos or ideas a client wants to show us (CJ, Dec 2026).
const MAX_FILES = 6;
const MAX_FILE_MB = 10;
type Upload = { key: string; file: File; preview: string | null };
const fileSize = (b: number) => (b < 1024 * 1024 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1024 / 1024).toFixed(1)} MB`);

// Builders and businesses are asked for the company name (CJ, Dec 2026).
const needsCompany = (r: Values["role"]) => r === "Builder" || r === "Business";

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.role) e.role = "Choose the option that fits you best.";
  if (needsCompany(v.role) && v.company.trim().length < 2)
    e.company = v.role === "Builder" ? "Please enter your company name." : "Please enter your business name.";
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  const digits = v.phone.replace(/\D/g, "");
  if (!(digits.length === 10 || (digits.length === 11 && digits.startsWith("1"))))
    e.phone = "Enter a 10-digit phone number, e.g. (540) 555-0123.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (v.projects.length === 0) e.projects = "Pick at least one, or choose Not sure.";
  if (!v.timeline) e.timeline = "Choose a rough timeline.";
  return e;
}

const fieldBase =
  "w-full border-0 border-b border-line-strong bg-transparent px-0 py-3 text-[17px] text-ink placeholder:text-ink/60 transition-colors focus:border-ink focus:outline-none focus-visible:outline-none";

export function ConsultForm({
  preselect,
  onDone,
  variant = "page",
}: {
  preselect?: ProjectType;
  onDone?: () => void;
  variant?: "modal" | "page";
}) {
  const uid = useId();
  const reduce = useReducedMotion();
  const [values, setValues] = useState<Values>({
    role: "",
    company: "",
    name: "",
    phone: "",
    email: "",
    town: "",
    projects: preselect ? [preselect] : [],
    timeline: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [uploadNote, setUploadNote] = useState("");
  const uploadsRef = useRef<Upload[]>([]);

  useEffect(() => {
    uploadsRef.current = uploads;
  }, [uploads]);
  // release the preview URLs when the form goes away
  useEffect(() => () => uploadsRef.current.forEach((u) => u.preview && URL.revokeObjectURL(u.preview)), []);

  const addFiles = (e: ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? []);
    e.target.value = ""; // so the same file can be picked again after removing it
    const notes: string[] = [];
    const ok = picked.filter((f) => {
      const allowed = f.type.startsWith("image/") || f.type === "application/pdf";
      if (!allowed) notes.push(`${f.name} isn’t a photo or PDF.`);
      else if (f.size > MAX_FILE_MB * 1024 * 1024) notes.push(`${f.name} is over ${MAX_FILE_MB} MB.`);
      return allowed && f.size <= MAX_FILE_MB * 1024 * 1024;
    });
    const room = MAX_FILES - uploads.length;
    if (ok.length > room) notes.push(`You can attach up to ${MAX_FILES} files.`);
    const added = ok.slice(0, Math.max(0, room)).map((file) => ({
      key: `${file.name}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2, 7)}`,
      file,
      preview: file.type.startsWith("image/") ? URL.createObjectURL(file) : null,
    }));
    setUploads([...uploads, ...added]);
    setUploadNote(notes.join(" "));
  };

  const removeUpload = (key: string) => {
    const gone = uploads.find((u) => u.key === key);
    if (gone?.preview) URL.revokeObjectURL(gone.preview);
    setUploads(uploads.filter((u) => u.key !== key));
    setUploadNote("");
  };

  const set = <K extends keyof Values>(k: K, v: Values[K]) => {
    const next = { ...values, [k]: v };
    setValues(next);
    if (touched) setErrors(validate(next));
  };

  const toggleProject = (p: ProjectType) => {
    const has = values.projects.includes(p);
    set("projects", has ? values.projects.filter((x) => x !== p) : [...values.projects, p]);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const errs = validate(values);
    setErrors(errs);
    const firstBad = Object.keys(errs)[0];
    if (firstBad) {
      document.getElementById(`${uid}-${firstBad}`)?.focus();
      return;
    }
    // Concept demo: nothing is sent anywhere.
    setSent(true);
  };

  const id = (k: string) => `${uid}-${k}`;
  const err = (k: keyof Values) =>
    errors[k] ? (
      <p id={`${id(k)}-err`} className="mt-2 text-[14px] text-red" role="alert">
        {errors[k]}
      </p>
    ) : null;

  if (sent) {
    const first = values.name.trim().split(/\s+/)[0];
    return (
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="py-6"
        role="status"
        aria-live="polite"
      >
        <svg viewBox="0 0 240 60" className="h-14 w-auto text-ink" aria-hidden="true">
          <path d="M2 58 H238" stroke="currentColor" strokeWidth="1" fill="none" />
          <path d="M20 58 V20 H220 V58" stroke="currentColor" strokeWidth="1" fill="none" />
          <path d="M40 58 V34 H200 V58" stroke="var(--red)" strokeWidth="1.5" fill="none" />
        </svg>
        <h3 className="display mt-8 text-[clamp(2.4rem,5vw,3.6rem)]">Thank you, {first}.</h3>
        <p className="mt-5 max-w-[42ch] text-[18px] leading-relaxed">
          <Confirm>We’ll call you within one business day</Confirm> to talk through your
          project. If it can’t wait, call the office at{" "}
          <a href={business.phone.href} className="underline decoration-red underline-offset-4">
            {business.phone.display}
          </a>
          .
        </p>
        <p className="annot mt-8 text-muted">
          Concept preview: this form does not send anything yet.
        </p>
        {variant === "modal" && onDone && (
          <button type="button" onClick={onDone} className="btn-red mt-10">
            Close
          </button>
        )}
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-9">
      <fieldset>
        <legend id={id("role")} tabIndex={-1} className="annot text-muted">
          I’m a
        </legend>
        <div className="mt-3 grid grid-cols-3 border border-line-strong" role="radiogroup" aria-labelledby={id("role")}>
          {roles.map((r, i) => {
            const on = values.role === r;
            return (
              <label
                key={r}
                className={`relative flex min-h-12 cursor-pointer items-center justify-center px-2 text-[15px] transition-colors ${
                  i > 0 ? "border-l border-line-strong" : ""
                } ${on ? "bg-ink text-plaster" : "hover:bg-plaster-2"}`}
              >
                <input
                  type="radio"
                  name={`${uid}-role`}
                  value={r}
                  checked={on}
                  onChange={() => set("role", r)}
                  className="peer sr-only"
                  data-autofocus={i === 0 ? "" : undefined}
                />
                <span className="peer-focus-visible:underline peer-focus-visible:decoration-red peer-focus-visible:decoration-2 peer-focus-visible:underline-offset-4">
                  {r}
                </span>
              </label>
            );
          })}
        </div>
        {err("role")}
      </fieldset>

      {needsCompany(values.role) && (
        <div>
          <label htmlFor={id("company")} className="annot text-muted">
            {values.role === "Builder" ? "Builder / company name" : "Business name"}
          </label>
          <input
            id={id("company")}
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => set("company", e.target.value)}
            aria-invalid={!!errors.company}
            aria-describedby={errors.company ? `${id("company")}-err` : undefined}
            className={fieldBase}
          />
          {err("company")}
        </div>
      )}

      <div className="grid gap-9 sm:grid-cols-2">
        {(
          [
            ["name", "Name", "text", "name"],
            ["phone", "Phone", "tel", "tel"],
            ["email", "Email", "email", "email"],
            ["town", "Town (optional)", "text", "address-level2"],
          ] as const
        ).map(([k, label, type, auto]) => (
          <div key={k}>
            <label htmlFor={id(k)} className="annot text-muted">
              {label}
            </label>
            <input
              id={id(k)}
              type={type}
              autoComplete={auto}
              value={values[k]}
              onChange={(e) => set(k, e.target.value)}
              aria-invalid={!!errors[k]}
              aria-describedby={errors[k] ? `${id(k)}-err` : undefined}
              className={fieldBase}
            />
            {err(k)}
          </div>
        ))}
      </div>

      <fieldset>
        <legend id={id("projects")} tabIndex={-1} className="annot text-muted">
          Project type (choose any)
        </legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {projectTypes.map((p) => {
            const on = values.projects.includes(p);
            return (
              <label
                key={p}
                className={`relative inline-flex min-h-11 cursor-pointer items-center gap-2 border px-4 text-[15px] transition-colors ${
                  on ? "border-ink bg-ink text-plaster" : "border-line-strong hover:border-ink"
                }`}
              >
                <input
                  type="checkbox"
                  checked={on}
                  onChange={() => toggleProject(p)}
                  className="peer sr-only"
                />
                {on && <Check size={14} weight="bold" aria-hidden="true" />}
                <span className="peer-focus-visible:underline peer-focus-visible:decoration-red peer-focus-visible:decoration-2 peer-focus-visible:underline-offset-4">
                  {p}
                </span>
              </label>
            );
          })}
        </div>
        {err("projects")}
      </fieldset>

      <div>
        <label htmlFor={id("timeline")} className="annot text-muted">
          Timeline
        </label>
        <select
          id={id("timeline")}
          value={values.timeline}
          onChange={(e) => set("timeline", e.target.value)}
          aria-invalid={!!errors.timeline}
          aria-describedby={errors.timeline ? `${id("timeline")}-err` : undefined}
          className={`${fieldBase} cursor-pointer appearance-none bg-[url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='14' height='8'><path d='M1 1l6 6 6-6' stroke='%23141414' fill='none'/></svg>")] bg-[length:14px_8px] bg-[position:right_4px_center] bg-no-repeat pr-8`}
        >
          <option value="" disabled>
            Choose one
          </option>
          {timelines.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        {err("timeline")}
      </div>

      <div>
        <label htmlFor={id("message")} className="annot text-muted">
          Message (optional)
        </label>
        <textarea
          id={id("message")}
          rows={4}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          placeholder="The room, the style of home, anything you’ve seen and liked."
          className={`${fieldBase} resize-y`}
        />
      </div>

      <div>
        <p id={id("uploads-label")} className="annot text-muted">
          Photos or ideas (optional)
        </p>
        <label
          className={`relative mt-3 flex min-h-[88px] items-center gap-4 border border-dashed border-line-strong px-5 py-4 transition-colors focus-within:border-ink ${
            uploads.length >= MAX_FILES ? "opacity-50" : "cursor-pointer hover:border-ink hover:bg-plaster-2"
          }`}
        >
          <input
            id={id("uploads")}
            type="file"
            accept="image/*,application/pdf"
            multiple
            disabled={uploads.length >= MAX_FILES}
            onChange={addFiles}
            aria-labelledby={id("uploads-label")}
            aria-describedby={id("uploads-hint")}
            className="peer sr-only"
          />
          <UploadSimple size={24} weight="light" className="shrink-0" aria-hidden="true" />
          <span>
            <span className="block text-[17px] peer-focus-visible:underline">
              Upload a photo, a sketch or something you’ve seen and liked
            </span>
            <span id={id("uploads-hint")} className="mt-1 block text-[14px] text-muted">
              Photos or PDFs, up to {MAX_FILES} files, {MAX_FILE_MB} MB each.
            </span>
          </span>
        </label>
        <p className="mt-2 text-[14px] text-red empty:hidden" role="status" aria-live="polite">
          {uploadNote}
        </p>
        {uploads.length > 0 && (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {uploads.map((u) => (
              <li key={u.key} className="flex items-center gap-3 border border-line p-2">
                {u.preview ? (
                  // eslint-disable-next-line @next/next/no-img-element -- local blob preview
                  <img src={u.preview} alt="" className="size-14 shrink-0 object-cover" />
                ) : (
                  <span className="grid size-14 shrink-0 place-items-center bg-plaster-2">
                    <FileText size={22} weight="light" aria-hidden="true" />
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px]">{u.file.name}</span>
                  <span className="block text-[13px] text-muted">{fileSize(u.file.size)}</span>
                </span>
                <button
                  type="button"
                  onClick={() => removeUpload(u.key)}
                  className="grid size-11 shrink-0 place-items-center text-muted hover:text-red"
                  aria-label={`Remove ${u.file.name}`}
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <button type="submit" className="btn-red">
          {CTA_LABEL}
          <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />
        </button>
        <p className="text-[15px] text-muted">
          Or call{" "}
          <a href={business.phone.href} className="text-ink underline decoration-red underline-offset-4">
            {business.phone.display}
          </a>
        </p>
      </div>
    </form>
  );
}
