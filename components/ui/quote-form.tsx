"use client";

import {
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
  useState,
} from "react";
import { FormField, TextArea, TextInput } from "@/components/ui/form-field";
import { departments } from "@/lib/departmentsData";
import { EMAIL } from "@/lib/contactInfo";

const allowedExtensions = [".pdf", ".dwg", ".dxf", ".xlsx"] as const;
const allowedExtensionSet = new Set<string>(allowedExtensions);
const fileTypes = ".PDF, .DWG, .DXF, .XLSX";
const selectClass =
  "mt-2 block w-full rounded border border-slate-300 bg-white px-4 py-3 text-sm text-navy focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/30";

function getExtension(fileName: string) {
  const extensionIndex = fileName.lastIndexOf(".");
  return extensionIndex < 0
    ? ""
    : fileName.slice(extensionIndex).toLowerCase();
}

function getFileKey(file: File) {
  return `${file.name}:${file.size}:${file.lastModified}`;
}

function formatFileSize(bytes: number) {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function QuoteForm({
  initialDepartment = "",
}: {
  initialDepartment?: string;
}) {
  const [attachments, setAttachments] = useState<File[]>([]);
  const [attachmentError, setAttachmentError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [submissionError, setSubmissionError] = useState("");

  function addFiles(fileList: FileList | File[]) {
    const incomingFiles = Array.from(fileList);
    const validFiles = incomingFiles.filter((file) =>
      allowedExtensionSet.has(getExtension(file.name)),
    );
    const rejectedCount = incomingFiles.length - validFiles.length;

    setAttachments((currentFiles) => {
      const knownFiles = new Set(currentFiles.map(getFileKey));
      const newFiles = validFiles.filter((file) => {
        const key = getFileKey(file);
        if (knownFiles.has(key)) {
          return false;
        }

        knownFiles.add(key);
        return true;
      });

      return [...currentFiles, ...newFiles];
    });

    setAttachmentError(
      rejectedCount > 0
        ? `Some files were not added. Supported formats: ${fileTypes}.`
        : "",
    );
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    if (event.currentTarget.files) {
      addFiles(event.currentTarget.files);
    }

    event.currentTarget.value = "";
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragging(false);
    addFiles(event.dataTransfer.files);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    setIsSubmitting(true);
    setSubmissionMessage("");
    setSubmissionError("");

    try {
      const response = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName: formData.get("organization"),
          contactPerson: formData.get("contactPerson"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          countryRegion: formData.get("region"),
          department: formData.get("department"),
          projectTimeline: formData.get("timeline"),
          projectDescription: formData.get("description"),
          uploadedFileUrls: [],
        }),
      });

      let result: unknown;
      try {
        result = await response.json();
      } catch {
        setSubmissionError("The RFQ service returned an unreadable response.");
        return;
      }

      if (!response.ok) {
        const errorMessage =
          result &&
          typeof result === "object" &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "Unable to submit the quote request.";
        setSubmissionError(errorMessage);
        return;
      }

      if (
        result &&
        typeof result === "object" &&
        "mock" in result &&
        result.mock === true
      ) {
        setSubmissionMessage(
          "Local preview only: your RFQ was validated but not stored. Configure Supabase to save RFQs.",
        );
        return;
      }

      if (
        !result ||
        typeof result !== "object" ||
        !("id" in result) ||
        typeof result.id !== "string"
      ) {
        setSubmissionError("The RFQ service did not return a reference ID.");
        return;
      }

      setSubmissionMessage(
        `Your RFQ was stored with reference ${result.id}. No email notification is configured.`,
      );

      if (attachments.length > 0) {
        const subject = `Supporting files for RFQ ${result.id}`;
        const body = [
          `Please attach the following files to RFQ ${result.id}:`,
          ...attachments.map((file) => `- ${file.name}`),
        ].join("\n");
        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }
    } catch {
      setSubmissionError(
        "Could not reach the RFQ service. Check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextInput
          label="Company / Organization Name"
          name="organization"
          autoComplete="organization"
          required
        />
        <TextInput
          label="Contact Person"
          name="contactPerson"
          autoComplete="name"
          required
        />
        <TextInput
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
        <TextInput
          label="Phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          defaultValue="+234"
          required
        />

        <FormField label="Country / Region" name="region">
          <select
            id="region"
            name="region"
            className={selectClass}
            defaultValue="Nigeria"
            required
          >
            <option value="Nigeria">Nigeria</option>
            <option value="West Africa">West Africa</option>
            <option value="International">International</option>
          </select>
        </FormField>
        <FormField label="Department Selection" name="department">
          <select
            id="department"
            name="department"
            className={selectClass}
            defaultValue={initialDepartment}
            required
          >
            <option value="" disabled>
              Select a department
            </option>
            {departments.map((department) => (
              <option key={department.slug} value={department.slug}>
                {department.name}
              </option>
            ))}
          </select>
        </FormField>

        <div className="sm:col-span-2">
          <FormField label="Project Timeline" name="timeline">
            <select
              id="timeline"
              name="timeline"
              className={selectClass}
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select an expected timeline
              </option>
              <option value="Immediate">Immediate</option>
              <option value="Within 1 month">Within 1 month</option>
              <option value="1-3 months">1-3 months</option>
              <option value="3-6 months">3-6 months</option>
              <option value="More than 6 months">More than 6 months</option>
              <option value="To be confirmed">To be confirmed</option>
            </select>
          </FormField>
        </div>
      </div>

      <TextArea
        label="Project Description"
        name="description"
        rows={6}
        maxLength={4000}
        required
        placeholder="Describe the scope, location, specifications, quantities, and any key constraints."
      />

      <fieldset>
        <legend className="text-sm font-semibold text-steel">
          Drawings and supporting documents
        </legend>
        <p id="file-upload-help" className="mt-1 text-xs leading-5 text-slate-500">
          Add CAD drawings or BOQs. Accepted formats: {fileTypes}.
        </p>
        <input
          id="attachments"
          name="attachments"
          type="file"
          accept=".pdf,.dwg,.dxf,.xlsx,application/pdf,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          multiple
          className="sr-only peer"
          aria-describedby="file-upload-help"
          onChange={handleFileChange}
        />
        <label
          htmlFor="attachments"
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`mt-3 flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed px-5 py-7 text-center transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-amber peer-focus-visible:ring-offset-2 ${
            isDragging
              ? "border-amber bg-amber/10"
              : "border-slate-300 bg-surface hover:border-amber/70 hover:bg-amber/5"
          }`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-8 w-8 text-amber-700"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.7"
          >
            <path d="M12 16V4m0 0L7 9m5-5 5 5M5 15v4h14v-4" />
          </svg>
          <span className="mt-3 text-sm font-bold text-navy">
            Drop files here or choose files
          </span>
          <span className="mt-1 text-xs text-slate-500">
            {fileTypes} · Multiple files supported
          </span>
        </label>

        {attachmentError ? (
          <p role="alert" className="mt-3 text-sm font-medium text-red-700">
            {attachmentError}
          </p>
        ) : null}

        {attachments.length ? (
          <ul className="mt-4 divide-y divide-slate-200 rounded border border-slate-200">
            {attachments.map((file) => (
              <li
                key={getFileKey(file)}
                className="flex items-center justify-between gap-4 px-4 py-3"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-navy">
                    {file.name}
                  </span>
                  <span className="text-xs text-slate-500">
                    {formatFileSize(file.size)}
                  </span>
                </span>
                <button
                  type="button"
                  aria-label={`Remove ${file.name}`}
                  onClick={() =>
                    setAttachments((currentFiles) =>
                      currentFiles.filter(
                        (currentFile) =>
                          getFileKey(currentFile) !== getFileKey(file),
                      ),
                    )
                  }
                  className="shrink-0 rounded px-2 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </fieldset>

      <div className="border-t border-slate-200 pt-5">
        <p className="mb-4 text-xs leading-5 text-slate-500">
          Selected files remain in your browser and are not uploaded. After the
          RFQ is stored, a follow-up email draft will list the files so you can
          attach them manually.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-12 items-center justify-center rounded bg-amber px-6 py-3 text-sm font-bold text-navy transition-colors hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
        >
          {isSubmitting ? "Submitting RFQ..." : "Submit RFQ"}
        </button>
        {submissionMessage ? (
          <p
            role="status"
            className="mt-4 rounded border border-emerald-300 bg-emerald-50 p-4 text-sm leading-6 text-emerald-900"
          >
            {submissionMessage}
          </p>
        ) : null}
        {submissionError ? (
          <p
            role="alert"
            className="mt-4 rounded border border-red-300 bg-red-50 p-4 text-sm leading-6 text-red-800"
          >
            {submissionError}
          </p>
        ) : null}
      </div>
    </form>
  );
}
