import { cx } from "@/lib/utils/cx";

const control =
  "mt-1.5 block w-full rounded-sm border bg-white px-3.5 py-3 text-base text-ink placeholder:text-muted/70 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/25";

type BaseProps = {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  /** Prefix for ids so several forms can share a page. */
  idPrefix: string;
};

function Wrapper({
  name,
  label,
  error,
  hint,
  required,
  className,
  idPrefix,
  children,
}: BaseProps & { children: (ids: { id: string; describedBy?: string }) => React.ReactNode }) {
  const id = `${idPrefix}-${name}`;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[0.92rem] font-semibold text-ink">
        {label}
        {required ? (
          <span className="text-danger" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-muted"> (optional)</span>
        )}
      </label>
      {children({ id, describedBy })}
      {hint && (
        <p id={hintId} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-sm font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({
  type = "text",
  inputMode,
  autoComplete,
  defaultValue,
  placeholder,
  maxLength,
  inputRef,
  ...base
}: BaseProps & {
  type?: "text" | "tel" | "email" | "date";
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  defaultValue?: string;
  placeholder?: string;
  maxLength?: number;
  inputRef?: React.Ref<HTMLInputElement>;
}) {
  return (
    <Wrapper {...base}>
      {({ id, describedBy }) => (
        <input
          ref={inputRef}
          id={id}
          name={base.name}
          type={type}
          inputMode={inputMode}
          autoComplete={autoComplete}
          defaultValue={defaultValue}
          placeholder={placeholder}
          maxLength={maxLength}
          aria-required={base.required || undefined}
          aria-invalid={base.error ? true : undefined}
          aria-describedby={describedBy}
          className={cx(control, base.error ? "border-danger" : "border-ink/25")}
        />
      )}
    </Wrapper>
  );
}

export function TextareaField({
  rows = 4,
  defaultValue,
  placeholder,
  maxLength,
  ...base
}: BaseProps & { rows?: number; defaultValue?: string; placeholder?: string; maxLength?: number }) {
  return (
    <Wrapper {...base}>
      {({ id, describedBy }) => (
        <textarea
          id={id}
          name={base.name}
          rows={rows}
          defaultValue={defaultValue}
          placeholder={placeholder}
          maxLength={maxLength}
          aria-required={base.required || undefined}
          aria-invalid={base.error ? true : undefined}
          aria-describedby={describedBy}
          className={cx(control, "resize-y", base.error ? "border-danger" : "border-ink/25")}
        />
      )}
    </Wrapper>
  );
}

/**
 * Big tap-friendly choices. `multiple` → checkboxes (pick several),
 * otherwise radios (pick one). Native inputs, so they work without JavaScript
 * logic and submit with FormData.
 */
export function ChoiceChips({
  name,
  label,
  options,
  multiple,
  defaultValue,
  error,
  required,
  className,
  idPrefix,
}: {
  name: string;
  label: string;
  options: readonly { value: string; label: string }[];
  multiple?: boolean;
  defaultValue?: string;
  error?: string;
  required?: boolean;
  className?: string;
  idPrefix: string;
}) {
  const groupId = `${idPrefix}-${name}`;
  const errorId = error ? `${groupId}-error` : undefined;
  return (
    <fieldset className={className} aria-describedby={errorId} aria-invalid={error ? true : undefined}>
      <legend className="text-[0.92rem] font-semibold text-ink">
        {label}
        {required && (
          <span className="text-danger" aria-hidden="true">
            {" "}
            *
          </span>
        )}
        {multiple && <span className="font-normal text-muted"> (tap all that apply)</span>}
      </legend>
      <div className="mt-2.5 flex flex-wrap gap-2" data-field={name}>
        {options.map((o, i) => {
          const id = `${groupId}-${i}`;
          return (
            <label key={o.value} htmlFor={id} className="cursor-pointer">
              <input
                id={id}
                type={multiple ? "checkbox" : "radio"}
                name={name}
                value={o.value}
                defaultChecked={o.value === defaultValue}
                data-multi={multiple ? "" : undefined}
                className="peer sr-only"
              />
              <span
                className={cx(
                  "inline-flex min-h-11 items-center rounded-sm border px-3.5 text-[0.95rem] text-ink transition-colors",
                  "peer-checked:border-forest peer-checked:bg-forest peer-checked:text-paper",
                  "peer-focus-visible:outline peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal",
                  error ? "border-danger bg-white" : "border-ink/25 bg-white hover:border-forest",
                )}
              >
                {o.label}
              </span>
            </label>
          );
        })}
      </div>
      {error && (
        <p id={errorId} className="mt-1.5 text-sm font-medium text-danger">
          {error}
        </p>
      )}
    </fieldset>
  );
}

/** Hidden from people, tempting to bots. Must stay empty. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}
