import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";

type FormFieldProps = {
  label: string;
  name: string;
  hint?: string;
  children: ReactNode;
};

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
};

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  hint?: string;
};

const controlClasses =
  "mt-2 block w-full rounded border border-slate-300 bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-400 focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/30";

export function FormField({ label, name, hint, children }: FormFieldProps) {
  const hintId = hint ? `${name}-hint` : undefined;

  return (
    <div>
      <label htmlFor={name} className="text-sm font-semibold text-steel">
        {label}
      </label>
      {children}
      {hint ? (
        <p id={hintId} className="mt-1.5 text-xs leading-5 text-slate-500">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function TextInput({ label, hint, id, name, ...props }: TextInputProps) {
  const fieldName = name ?? id;
  if (!fieldName) {
    throw new Error("TextInput requires a name or id.");
  }
  const hintId = hint ? `${fieldName}-hint` : undefined;

  return (
    <FormField label={label} name={fieldName} hint={hint}>
      <input
        id={fieldName}
        name={fieldName}
        aria-describedby={hintId}
        className={controlClasses}
        {...props}
      />
    </FormField>
  );
}

export function TextArea({
  label,
  hint,
  id,
  name,
  ...props
}: TextAreaProps) {
  const fieldName = name ?? id;
  if (!fieldName) {
    throw new Error("TextArea requires a name or id.");
  }
  const hintId = hint ? `${fieldName}-hint` : undefined;

  return (
    <FormField label={label} name={fieldName} hint={hint}>
      <textarea
        id={fieldName}
        name={fieldName}
        aria-describedby={hintId}
        className={controlClasses}
        {...props}
      />
    </FormField>
  );
}
