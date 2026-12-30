"use client";

import { useState, type FormEvent } from "react";
import type { LmsCourse, LmsModule } from "@/lib/tetaLmsData";
import { Card } from "@/components/ui/card";

function escapePdfText(value: string) {
  return value
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapPdfLine(value: string, maxLength = 82) {
  const words = value.split(/\s+/);
  const lines: string[] = [];
  let line = "";

  for (const word of words) {
    if (line && `${line} ${word}`.length > maxLength) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }

  if (line) {
    lines.push(line);
  }

  return lines;
}

function downloadManualPdf(module: LmsModule) {
  const textLines = module.manualLines.flatMap((line) => wrapPdfLine(line));
  const commands = [
    "BT",
    "/F1 17 Tf",
    "50 750 Td",
    `(${escapePdfText(module.manualTitle)}) Tj`,
    "/F1 10 Tf",
    ...textLines.flatMap((line) => [
      "0 -24 Td",
      `(${escapePdfText(line)}) Tj`,
    ]),
    "ET",
  ].join("\n");
  const encoder = new TextEncoder();
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${encoder.encode(commands).length} >>\nstream\n${commands}\nendstream`,
  ];

  let document = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(encoder.encode(document).length);
    document += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const xrefOffset = encoder.encode(document).length;
  document += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  document += offsets
    .slice(1)
    .map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`)
    .join("");
  document += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  const url = URL.createObjectURL(
    new Blob([document], { type: "application/pdf" }),
  );
  const anchor = window.document.createElement("a");
  anchor.href = url;
  anchor.download = `${module.id}-manual.pdf`;
  window.document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function ModuleQuiz({ module }: { module: LmsModule }) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const isCorrect = selectedOption === module.quiz.correctOption;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <Card className="mt-7 p-5 sm:p-6">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
        Knowledge check
      </p>
      <h3 className="mt-3 font-heading text-lg font-bold uppercase tracking-wide text-navy">
        {module.quiz.question}
      </h3>
      <form onSubmit={handleSubmit} className="mt-4">
        <fieldset className="grid gap-3">
          <legend className="sr-only">Choose one answer</legend>
          {module.quiz.options.map((option, index) => (
            <label
              key={option}
              className="flex cursor-pointer items-start gap-3 rounded border border-slate-200 p-3 text-sm leading-6 text-slate-700 hover:border-amber/70"
            >
              <input
                type="radio"
                name={`quiz-${module.id}`}
                value={index}
                checked={selectedOption === index}
                onChange={() => {
                  setSelectedOption(index);
                  setSubmitted(false);
                }}
                required
                className="mt-1 accent-amber-600"
              />
              {option}
            </label>
          ))}
        </fieldset>
        <button
          type="submit"
          className="mt-4 inline-flex min-h-10 items-center justify-center rounded bg-navy px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-steel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
        >
          Check Answer
        </button>
      </form>
      {submitted ? (
        <p
          role="status"
          className={`mt-4 rounded p-3 text-sm font-medium ${
            isCorrect
              ? "bg-emerald-50 text-emerald-800"
              : "bg-amber/10 text-steel"
          }`}
        >
          {isCorrect
            ? "Correct. This practice result is not saved to a learner account."
            : "Not quite. Review the module notes and try again."}
        </p>
      ) : null}
    </Card>
  );
}

export function CoursePlayer({ course }: { course: LmsCourse }) {
  const initialModuleId = course.modules[0]?.id ?? "";
  const [activeModuleId, setActiveModuleId] = useState(initialModuleId);
  const [expandedModuleId, setExpandedModuleId] = useState(initialModuleId);
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const activeModule =
    course.modules.find((module) => module.id === activeModuleId) ??
    course.modules[0];
  const completion =
    course.modules.length > 0
      ? Math.round((completedModules.length / course.modules.length) * 100)
      : 0;

  if (!activeModule) {
    return null;
  }

  function toggleModuleComplete(moduleId: string) {
    setCompletedModules((current) =>
      current.includes(moduleId)
        ? current.filter((id) => id !== moduleId)
        : [...current, moduleId],
    );
  }

  return (
    <div className="grid items-start gap-7 xl:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)]">
      <div>
        <Card className="overflow-hidden rounded-md">
          <div className="flex aspect-video flex-col items-center justify-center bg-navy px-6 text-center text-white">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-amber/50 bg-amber/10 text-amber">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-7 w-7"
                fill="currentColor"
              >
                <path d="M8 5.5v13l10-6.5-10-6.5Z" />
              </svg>
            </span>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-amber">
              Video lesson placeholder
            </p>
            <h2 className="mt-2 font-heading text-xl font-bold uppercase tracking-wide sm:text-2xl">
              {activeModule.lessonTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Lesson media will appear here when published.
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-wide text-amber-700">
              {activeModule.title} / {activeModule.duration}
            </p>
            <p className="mt-3 leading-7 text-slate-600">
              {activeModule.summary}
            </p>
          </div>
        </Card>

        <Card className="mt-6 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
                Course resources
              </p>
              <h2 className="mt-2 font-heading text-lg font-bold uppercase tracking-wide text-navy">
                Technical manual
              </h2>
            </div>
            <button
              type="button"
              onClick={() => downloadManualPdf(activeModule)}
              className="inline-flex min-h-10 items-center justify-center rounded border border-navy px-4 py-2 text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
            >
              Download PDF
            </button>
          </div>
          <p className="mt-3 text-sm text-slate-600">
            {activeModule.manualTitle}
          </p>
        </Card>

        <ModuleQuiz key={activeModule.id} module={activeModule} />
      </div>

      <aside className="rounded-md border border-slate-200 bg-white p-5 sm:p-6 xl:sticky xl:top-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
              Course curriculum
            </p>
            <h2 className="mt-2 font-heading text-lg font-bold uppercase tracking-wide text-navy">
              Modules
            </h2>
          </div>
          <span className="rounded bg-surface px-2.5 py-1 text-xs font-bold text-steel">
            {completedModules.length}/{course.modules.length}
          </span>
        </div>
        <div
          className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-label="Course module completion"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={completion}
        >
          <div
            className="h-full rounded-full bg-amber transition-all"
            style={{ width: `${completion}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-slate-500">
          {completion}% of modules checked complete in this session
        </p>

        <ol className="mt-5 space-y-3">
          {course.modules.map((module) => {
            const isExpanded = expandedModuleId === module.id;
            const isActive = activeModuleId === module.id;
            const isComplete = completedModules.includes(module.id);
            const panelId = `module-panel-${module.id}`;

            return (
              <li
                key={module.id}
                className="overflow-hidden rounded border border-slate-200"
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => {
                    setActiveModuleId(module.id);
                    setExpandedModuleId(isExpanded ? "" : module.id);
                  }}
                  className={`flex w-full items-center justify-between gap-3 p-3 text-left text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber ${
                    isActive
                      ? "bg-navy text-white"
                      : "bg-white text-navy hover:bg-surface"
                  }`}
                >
                  <span>{module.title}</span>
                  <span aria-hidden="true" className="shrink-0 text-amber">
                    {isExpanded ? "-" : "+"}
                  </span>
                </button>
                <div
                  id={panelId}
                  hidden={!isExpanded}
                  className="border-t border-slate-200 p-3"
                >
                  <p className="text-xs leading-5 text-slate-600">
                    {module.lessonTitle}
                  </p>
                  <label className="mt-3 flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
                    <input
                      type="checkbox"
                      checked={isComplete}
                      onChange={() => toggleModuleComplete(module.id)}
                      className="h-4 w-4 accent-amber-600"
                    />
                    Mark module complete
                  </label>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="mt-4 text-xs leading-5 text-slate-500">
          Module completion is a local preview and is not saved to a student
          account.
        </p>
      </aside>
    </div>
  );
}
