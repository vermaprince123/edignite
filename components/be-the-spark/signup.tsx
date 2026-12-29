"use client";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { CheckCircle, Send, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ngoInfo } from "@/lib/data";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";
import { HCAPTCHA_SITE_KEY, submitToWeb3Forms } from "@/lib/web3forms";

export type SignupKind = "mentor" | "school";

const kinds: SignupKind[] = ["mentor", "school"];

// Error messages are translation keys under beTheSpark.form
const text = (error: string, min = 2) => z.string({ error }).trim().min(min, { error });

const contactFields = {
  name: text("errorName"),
  phone: z.string().trim().regex(/^\+?[\d\s()-]{10,20}$/, { error: "errorPhone" }),
  email: z.string().trim().pipe(z.email({ error: "errorEmail" })),
};

const schemas = {
  mentor: z.object({ ...contactFields, mode: text("errorMode") }),
  school: z.object({
    ...contactFields,
    designation: text("errorDesignation"),
    schoolName: text("errorSchoolName"),
    schoolAddress: text("errorSchoolAddress", 5),
  }),
};

type FieldName =
  | "name"
  | "phone"
  | "email"
  | "designation"
  | "schoolName"
  | "schoolAddress";

type FormValues = Record<FieldName | "mode", string>;

interface FieldConfig {
  name: FieldName;
  type: "text" | "tel" | "email";
  autoComplete: string;
}

const nameField: FieldConfig = { name: "name", type: "text", autoComplete: "name" };
const phoneField: FieldConfig = { name: "phone", type: "tel", autoComplete: "tel" };
const emailField: FieldConfig = { name: "email", type: "email", autoComplete: "email" };

const fields: Record<SignupKind, FieldConfig[]> = {
  mentor: [nameField, phoneField, emailField],
  school: [
    nameField,
    { name: "designation", type: "text", autoComplete: "organization-title" },
    phoneField,
    emailField,
    { name: "schoolName", type: "text", autoComplete: "organization" },
    { name: "schoolAddress", type: "text", autoComplete: "street-address" },
  ],
};

// The email Edignite receives is always in English
const emails: Record<
  SignupKind,
  { subject: string; fromName: string; message: (values: FormValues) => string }
> = {
  mentor: {
    subject: "Volunteering - Be the Spark",
    fromName: "Be the Spark Mentor Form",
    message: (v) => `Programme: Be the Spark\nPreferred mode: ${v.mode}`,
  },
  school: {
    subject: "School Enrolment - Be the Spark",
    fromName: "Be the Spark School Form",
    message: (v) =>
      [
        "Programme: Be the Spark",
        `Designation: ${v.designation}`,
        `School name: ${v.schoolName}`,
        `School address: ${v.schoolAddress}`,
      ].join("\n"),
  },
};

function SignupForm({ kind }: { kind: SignupKind }) {
  const { t } = useLanguage();
  const label = (key: string) => t(`beTheSpark.form.${key}`);
  const [status, setStatus] = useState<"idle" | "success" | "error" | "captcha">("idle");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const captchaRef = useRef<HCaptcha>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    // Each form only registers the fields in its own schema
    resolver: zodResolver(schemas[kind] as unknown as z.ZodType<FormValues, FormValues>),
  });

  const onSubmit = async (values: FormValues) => {
    if (!captchaToken) {
      setStatus("captcha");
      return;
    }
    setStatus("idle");
    const { subject, fromName, message } = emails[kind];
    try {
      await submitToWeb3Forms({
        name: values.name,
        email: values.email,
        phone: values.phone,
        message: message(values),
        subject,
        fromName,
        captchaToken,
      });
      setStatus("success");
      reset();
    } catch (error) {
      console.error("Error submitting Be the Spark form:", error);
      setStatus("error");
    } finally {
      // A captcha token can only be used once
      setCaptchaToken(null);
      captchaRef.current?.resetCaptcha();
    }
  };

  const errorText = (name: keyof FormValues) => {
    const message = errors[name]?.message;
    return message ? (
      <p id={`${kind}-${name}-error`} className="text-sm text-destructive">
        {label(message)}
      </p>
    ) : null;
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5 p-6 md:p-8">
      {fields[kind].map(({ name, type, autoComplete }) => (
        <div key={name} className="space-y-2">
          <label htmlFor={`${kind}-${name}`} className="text-sm font-medium">
            {label(name)}
          </label>
          <input
            id={`${kind}-${name}`}
            type={type}
            autoComplete={autoComplete}
            aria-invalid={!!errors[name]}
            aria-describedby={errors[name] ? `${kind}-${name}-error` : undefined}
            {...register(name)}
            className="w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
          {errorText(name)}
        </div>
      ))}

      {kind === "mentor" && (
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium mb-2">{label("mode")}</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { value: "Online", key: "online" },
              { value: "Offline (Surat)", key: "offline", note: "offlineNote" },
            ].map((option) => (
              <label
                key={option.key}
                className="flex items-start gap-3 rounded-md border border-input p-3 text-sm cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/5"
              >
                <input
                  type="radio"
                  value={option.value}
                  {...register("mode")}
                  className="mt-0.5 h-4 w-4 accent-primary"
                />
                <span>
                  <span className="font-medium">{label(option.key)}</span>
                  {option.note && (
                    <span className="block text-muted-foreground">{label(option.note)}</span>
                  )}
                </span>
              </label>
            ))}
          </div>
          {errorText("mode")}
        </fieldset>
      )}

      <div className="flex justify-center">
        <HCaptcha
          ref={captchaRef}
          sitekey={HCAPTCHA_SITE_KEY}
          onVerify={(token) => {
            setCaptchaToken(token);
            setStatus("idle");
          }}
          onExpire={() => setCaptchaToken(null)}
          reCaptchaCompat={false}
        />
      </div>

      <div aria-live="polite">
        {status === "success" && (
          <div className="flex items-center gap-2 p-3 rounded-md bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-200">
            <CheckCircle className="h-5 w-5 shrink-0" />
            <p className="text-sm">{label("success")}</p>
          </div>
        )}
        {(status === "error" || status === "captcha") && (
          <div className="flex items-center gap-2 p-3 rounded-md bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200">
            <XCircle className="h-5 w-5 shrink-0" />
            <p className="text-sm">
              {status === "captcha" ? label("errorCaptcha") : `${label("error")} ${ngoInfo.email}`}
            </p>
          </div>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className={cn(
          "w-full text-base font-semibold",
          kind === "mentor" && "bg-amber-400 text-amber-950 hover:bg-amber-500"
        )}
      >
        <Send className={cn(isSubmitting && "animate-pulse")} />
        {isSubmitting ? label("submitting") : t(`beTheSpark.cta.${kind}`)}
      </Button>
    </form>
  );
}

interface SignupProps {
  // Set once the visitor picks a form on the page; until then the URL decides
  selected: SignupKind | null;
  onSelect: (kind: SignupKind) => void;
}

export function Signup({ selected, onSelect }: SignupProps) {
  const { t } = useLanguage();
  const fromUrl = useSearchParams().get("join") === "school" ? "school" : "mentor";
  const active = selected ?? fromUrl;

  return (
    <div className="max-w-2xl mx-auto rounded-xl border bg-card overflow-hidden shadow-sm">
      <div role="tablist" aria-label={t("beTheSpark.join.title")} className="grid grid-cols-2">
        {kinds.map((kind) => (
          <button
            key={kind}
            type="button"
            role="tab"
            id={`tab-${kind}`}
            aria-controls={`panel-${kind}`}
            aria-selected={active === kind}
            onClick={() => onSelect(kind)}
            className={cn(
              "px-3 py-4 font-semibold border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
              active === kind
                ? "border-primary text-primary"
                : "border-border bg-muted text-muted-foreground hover:text-foreground"
            )}
          >
            {t(`beTheSpark.cta.${kind}`)}
          </button>
        ))}
      </div>
      {/* Both stay mounted so switching tabs keeps what was typed */}
      {kinds.map((kind) => (
        <div
          key={kind}
          role="tabpanel"
          id={`panel-${kind}`}
          aria-labelledby={`tab-${kind}`}
          hidden={active !== kind}
        >
          <SignupForm kind={kind} />
        </div>
      ))}
    </div>
  );
}
