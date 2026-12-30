"use client";

import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { TextArea, TextInput } from "@/components/ui/form-field";
import { Card } from "@/components/ui/card";
import { EMAIL } from "@/lib/contactInfo";

const inquiryTabs = [
  { id: "corporate", label: "Corporate Engineering Inquiry" },
  { id: "teta", label: "TETA Academy Admissions" },
] as const;

type InquiryType = (typeof inquiryTabs)[number]["id"];

function InquiryForm({ type }: { type: InquiryType }) {
  const isCorporate = type === "corporate";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = isCorporate
      ? `Corporate engineering inquiry: ${formData.get("topic")}`
      : `TETA admissions inquiry: ${formData.get("topic")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      ...(isCorporate
        ? [`Company / Organization: ${formData.get("organization")}`]
        : []),
      `Email: ${formData.get("email")}`,
      `Phone: ${formData.get("phone")}`,
      `${isCorporate ? "Engineering requirement" : "Course of interest"}: ${formData.get("topic")}`,
      `Additional details: ${formData.get("details") || "Not provided"}`,
    ].join("\n");

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      {isCorporate ? (
        <TextInput
          label="Company / Organization"
          name="organization"
          autoComplete="organization"
          required
        />
      ) : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <TextInput
          label={isCorporate ? "Contact person" : "Full name"}
          name="name"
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
        <TextInput
          label={isCorporate ? "Department / service" : "Course of interest"}
          name="topic"
          required
        />
      </div>
      <TextArea
        label={isCorporate ? "Project requirements" : "Admissions enquiry"}
        name="details"
        rows={5}
        placeholder={
          isCorporate
            ? "Briefly describe your scope, location, and expected timeline."
            : "Tell us about your training goals or admissions question."
        }
      />
      <div>
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center rounded bg-navy px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-steel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
        >
          Prepare {isCorporate ? "Corporate Inquiry" : "Admissions Inquiry"}
        </button>
        <p className="mt-3 text-xs leading-5 text-slate-500">
          This prepares an email draft for you to review and send. The website
          does not submit or store form details.
        </p>
      </div>
    </form>
  );
}

export function ContactInquiryTabs() {
  const [activeTab, setActiveTab] = useState<InquiryType>("corporate");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeTabIndex = inquiryTabs.findIndex((tab) => tab.id === activeTab);

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    let nextIndex = activeTabIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (activeTabIndex + 1) % inquiryTabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (activeTabIndex - 1 + inquiryTabs.length) % inquiryTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = inquiryTabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveTab(inquiryTabs[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <Card className="rounded-md p-5 sm:p-8">
      <div
        role="tablist"
        aria-label="Choose an inquiry type"
        className="grid gap-2 border-b border-slate-200 sm:grid-cols-2"
      >
        {inquiryTabs.map((tab, index) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${tab.id}-tab`}
              aria-selected={isActive}
              aria-controls={`${tab.id}-panel`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={handleTabKeyDown}
              className={`min-h-12 border-b-2 px-3 py-3 text-left text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber ${
                isActive
                  ? "border-amber text-navy"
                  : "border-transparent text-slate-500 hover:text-navy"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        id="corporate-panel"
        role="tabpanel"
        aria-labelledby="corporate-tab"
        hidden={activeTab !== "corporate"}
        className="pt-6"
      >
        <h2 className="mb-5 font-heading text-lg font-bold uppercase tracking-wide text-navy">
          Corporate Engineering Inquiry
        </h2>
        <InquiryForm type="corporate" />
      </div>
      <div
        id="teta-panel"
        role="tabpanel"
        aria-labelledby="teta-tab"
        hidden={activeTab !== "teta"}
        className="pt-6"
      >
        <h2 className="mb-5 font-heading text-lg font-bold uppercase tracking-wide text-navy">
          TETA Academy Admissions
        </h2>
        <InquiryForm type="teta" />
      </div>
    </Card>
  );
}
