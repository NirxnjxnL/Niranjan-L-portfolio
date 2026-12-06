"use client"

import * as React from "react"
import Link from "next/link"
import Script from "next/script"
import { useTheme } from "next-themes"
import { ArrowLeft, ArrowUpRight, AlertCircle, CheckCircle2, Loader2, RotateCcw } from "lucide-react"

declare global {
  interface Window {
    grecaptcha?: {
      ready?: (cb: () => void) => void
      render: (
        container: HTMLElement,
        parameters: {
          sitekey: string
          theme?: "light" | "dark"
          callback?: (token: string) => void
          "expired-callback"?: () => void
          "error-callback"?: () => void
        }
      ) => number
      reset: (widgetId?: number) => void
    }
  }
}

interface EnquiryFormState {
  clientName: string
  email: string
  businessName: string
  serviceRequired: string
  projectDescription: string
  estimatedBudget: string
  expectedTimeline: string
  referenceLinks: string
  honeypot: string
}

type ValidationErrors = Partial<Record<keyof EnquiryFormState | "recaptcha", string>>
type SubmissionStatus = "idle" | "submitting" | "success" | "error" | "returned"

const initialFormState: EnquiryFormState = {
  clientName: "",
  email: "",
  businessName: "",
  serviceRequired: "",
  projectDescription: "",
  estimatedBudget: "",
  expectedTimeline: "",
  referenceLinks: "",
  honeypot: "",
}

const serviceOptions = [
  "Brand Identity",
  "Packaging Design",
  "Posters & Visual Art",
  "Social Media Design",
  "Campaign Design",
  "Multiple / Brand Package",
]

const budgetOptions = [
  "Under ₹15,000",
  "₹15,000 – ₹35,000",
  "₹35,000 – ₹75,000",
  "₹75,000+",
  "Flexible / Let's discuss",
]

const timelineOptions = [
  "Flexible (3–4+ weeks)",
  "2–3 weeks",
  "1–2 weeks",
]

const MAX_LENGTHS = {
  clientName: 100,
  email: 254,
  businessName: 120,
  projectDescription: 2000,
  referenceLinks: 500,
} as const

/** Validates optional comma/whitespace-separated reference URLs (http/https only). */
function validateReferenceUrls(rawValue: string): string | undefined {
  const trimmed = rawValue.trim()
  if (!trimmed) return undefined

  const tokens = trimmed.split(/[\s,]+/).filter(Boolean)
  for (const token of tokens) {
    try {
      const parsed = new URL(token)
      const isHttp = parsed.protocol === "http:" || parsed.protocol === "https:"
      if (!isHttp || !parsed.hostname.includes(".")) {
        return "Please enter valid https:// or http:// links (separated by spaces or commas)."
      }
    } catch {
      return "Please enter valid https:// or http:// links (separated by spaces or commas)."
    }
  }
  return undefined
}

/** Formspree-powered freelance enquiry form preserving the approved 4-colour editorial UI. */
export default function FreelanceEnquiryForm() {
  const { resolvedTheme } = useTheme()
  const [form, setForm] = React.useState<EnquiryFormState>(initialFormState)
  const [errors, setErrors] = React.useState<ValidationErrors>({})
  const [status, setStatus] = React.useState<SubmissionStatus>("idle")
  const [errorDetail, setErrorDetail] = React.useState<string | null>(null)
  const [recaptchaToken, setRecaptchaToken] = React.useState("")
  const isSubmittingRef = React.useRef(false)
  const didExternalRedirectRef = React.useRef(false)
  const formRef = React.useRef<HTMLFormElement>(null)
  const recaptchaContainerRef = React.useRef<HTMLDivElement>(null)
  const widgetIdRef = React.useRef<number | null>(null)

  const formId = (process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID ?? "").trim()
  const recaptchaSiteKey = (process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "").trim()
  const formspreeEndpoint = formId ? `https://formspree.io/f/${encodeURIComponent(formId)}` : ""

  const mountRecaptchaWidget = React.useCallback(() => {
    if (!recaptchaSiteKey || !recaptchaContainerRef.current || widgetIdRef.current !== null) return
    const grecaptcha = window.grecaptcha
    if (!grecaptcha) return

    const doRender = () => {
      if (!recaptchaContainerRef.current || widgetIdRef.current !== null || !window.grecaptcha?.render) return
      widgetIdRef.current = window.grecaptcha.render(recaptchaContainerRef.current, {
        sitekey: recaptchaSiteKey,
        theme: resolvedTheme === "dark" ? "dark" : "light",
        callback: (token: string) => {
          setRecaptchaToken(token)
          setErrors((prev) => (prev.recaptcha ? { ...prev, recaptcha: undefined } : prev))
        },
        "expired-callback": () => {
          setRecaptchaToken("")
          setErrors((prev) => ({
            ...prev,
            recaptcha: "CAPTCHA verification expired. Please check the box again.",
          }))
        },
        "error-callback": () => {
          setRecaptchaToken("")
          setErrors((prev) => ({
            ...prev,
            recaptcha: "CAPTCHA check failed to load. Please refresh the page or email me directly.",
          }))
        },
      })
    }

    if (typeof grecaptcha.ready === "function") {
      grecaptcha.ready(doRender)
    } else if (typeof grecaptcha.render === "function") {
      doRender()
    }
  }, [recaptchaSiteKey, resolvedTheme])

  React.useEffect(() => {
    mountRecaptchaWidget()
  }, [mountRecaptchaWidget])

  React.useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        isSubmittingRef.current = false
        if (didExternalRedirectRef.current) {
          didExternalRedirectRef.current = false
          setStatus("returned")
        } else {
          setStatus((prev) => (prev === "submitting" ? "idle" : prev))
        }
      }
    }
    window.addEventListener("pageshow", handlePageShow)
    return () => window.removeEventListener("pageshow", handlePageShow)
  }, [])

  const resetRecaptchaWidget = React.useCallback(() => {
    setRecaptchaToken("")
    if (widgetIdRef.current !== null && window.grecaptcha?.reset) {
      window.grecaptcha.reset(widgetIdRef.current)
    }
  }, [])

  const handleChange = (field: keyof EnquiryFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (status === "error" || status === "returned") {
      setStatus("idle")
      setErrorDetail(null)
    }
  }

  const validate = (): ValidationErrors => {
    const nextErrors: ValidationErrors = {}

    const trimmedName = form.clientName.trim()
    if (!trimmedName) {
      nextErrors.clientName = "Please enter your name."
    } else if (trimmedName.length > MAX_LENGTHS.clientName) {
      nextErrors.clientName = `Name must be ${MAX_LENGTHS.clientName} characters or fewer.`
    }

    const trimmedEmail = form.email.trim()
    if (!trimmedEmail) {
      nextErrors.email = "Please enter your email address."
    } else if (
      trimmedEmail.length > MAX_LENGTHS.email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)
    ) {
      nextErrors.email = "Please enter a valid email address."
    }

    if (form.businessName.trim().length > MAX_LENGTHS.businessName) {
      nextErrors.businessName = `Business name must be ${MAX_LENGTHS.businessName} characters or fewer.`
    }

    if (!form.serviceRequired || !serviceOptions.includes(form.serviceRequired)) {
      nextErrors.serviceRequired = "Please select a service."
    }

    const trimmedDesc = form.projectDescription.trim()
    if (!trimmedDesc) {
      nextErrors.projectDescription = "Please describe your project requirements."
    } else if (trimmedDesc.length > MAX_LENGTHS.projectDescription) {
      nextErrors.projectDescription = `Project description must be ${MAX_LENGTHS.projectDescription} characters or fewer.`
    }

    const refError = validateReferenceUrls(form.referenceLinks)
    if (refError) {
      nextErrors.referenceLinks = refError
    }

    if (recaptchaSiteKey && !recaptchaToken) {
      nextErrors.recaptcha = "Please complete the CAPTCHA verification."
    }

    return nextErrors
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Prevent accidental double submissions while a request is in flight
    if (isSubmittingRef.current) return

    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    if (!formId) {
      setErrorDetail("The enquiry form is not configured right now.")
      setStatus("error")
      return
    }

    isSubmittingRef.current = true
    setStatus("submitting")
    setErrorDetail(null)
    let redirectingToCaptcha = false

    const cleanName = form.clientName.trim()
    const cleanEmail = form.email.trim()
    const cleanBusiness = form.businessName.trim()
    const cleanDescription = form.projectDescription.trim()
    const cleanReferences = form.referenceLinks.trim()

    const payload: Record<string, string> = {
      client_name: cleanName,
      email: cleanEmail,
      business_name: cleanBusiness || "Not provided",
      service_required: form.serviceRequired,
      project_description: cleanDescription,
      estimated_budget: form.estimatedBudget || "Not specified",
      expected_timeline: form.expectedTimeline || "Not specified",
      reference_links: cleanReferences || "None provided",
      _subject: `New Freelance Enquiry — ${cleanName.replace(/[\r\n]+/g, " ")} — ${form.serviceRequired}`,
      _gotcha: form.honeypot,
    }

    if (recaptchaSiteKey && recaptchaToken) {
      payload["g-recaptcha-response"] = recaptchaToken
    }

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })

      if (response.ok) {
        didExternalRedirectRef.current = false
        resetRecaptchaWidget()
        setStatus("success")
      } else {
        const errorData = (await response.json().catch(() => null)) as {
          error?: string
          errors?: Array<{ message?: string }>
        } | null
        const serverError = typeof errorData?.error === "string" ? errorData.error : ""
        const requiresBuiltInCaptcha =
          response.status === 403 && /recaptcha|custom key/i.test(serverError)

        if (requiresBuiltInCaptcha && !recaptchaSiteKey && formRef.current && !didExternalRedirectRef.current) {
          // Formspree built-in reCAPTCHA blocks Accept: application/json AJAX;
          // fall back to native POST once per submit so Formspree's hosted CAPTCHA challenge runs.
          redirectingToCaptcha = true
          didExternalRedirectRef.current = true
          formRef.current.submit()
          return
        }

        resetRecaptchaWidget()
        if (response.status === 403 && /recaptcha|captcha/i.test(serverError)) {
          setErrorDetail("CAPTCHA verification was rejected or expired. Please complete the check again.")
        } else if (Array.isArray(errorData?.errors) && errorData.errors.length > 0) {
          setErrorDetail("Formspree couldn't validate one of your details (such as your email address).")
        } else {
          setErrorDetail(null)
        }
        setStatus("error")
      }
    } catch {
      resetRecaptchaWidget()
      setErrorDetail("A network error prevented your enquiry from sending.")
      setStatus("error")
    } finally {
      if (!redirectingToCaptcha) {
        isSubmittingRef.current = false
      }
    }
  }

  const handleReset = () => {
    setForm(initialFormState)
    setErrors({})
    setErrorDetail(null)
    didExternalRedirectRef.current = false
    resetRecaptchaWidget()
    setStatus("idle")
  }

  const isSubmitting = status === "submitting"

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="p-6 md:p-8 rounded-2xl border border-border bg-card space-y-6"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric text-paper text-xs font-semibold tracking-wide">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Enquiry Sent</span>
        </div>

        <div className="space-y-3">
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
            Thank you! Your enquiry has been received.
          </h3>
          <p className="text-base text-muted-foreground leading-relaxed">
            Your project details have been submitted successfully.
          </p>
          <p className="text-base text-muted-foreground leading-relaxed">
            I&apos;ll review your requirements and get back to you as soon as possible.
          </p>
          <p className="text-sm font-semibold text-foreground">&mdash; Niranjan L.</p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-electric text-paper text-sm font-semibold hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-foreground/25 text-foreground text-sm font-semibold hover:border-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Submit Another Enquiry</span>
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      action={formspreeEndpoint || undefined}
      method="POST"
      onSubmit={handleSubmit}
      noValidate
      className="relative p-6 md:p-8 rounded-2xl border border-border bg-card space-y-6"
    >
      <input
        type="hidden"
        name="_subject"
        value={`New Freelance Enquiry — ${form.clientName.trim().replace(/[\r\n]+/g, " ") || "Client"} — ${form.serviceRequired || "Design"}`}
      />

      {/* Honeypot field for Formspree spam filtering */}
      <div
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}
      >
        <label htmlFor="_gotcha">Leave this field empty</label>
        <input
          id="_gotcha"
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.honeypot}
          onChange={(e) => handleChange("honeypot", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Client Name */}
        <div className="space-y-2">
          <label
            htmlFor="clientName"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-foreground"
          >
            Client Name <span className="text-electric dark:text-paper">*</span>
          </label>
          <input
            id="clientName"
            name="client_name"
            type="text"
            required
            maxLength={MAX_LENGTHS.clientName}
            value={form.clientName}
            onChange={(e) => handleChange("clientName", e.target.value)}
            aria-invalid={Boolean(errors.clientName)}
            aria-describedby={errors.clientName ? "clientName-error" : undefined}
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-60"
          />
          {errors.clientName && (
            <p id="clientName-error" role="alert" className="text-xs font-medium text-electric dark:text-paper">
              {errors.clientName}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-foreground"
          >
            Email Address <span className="text-electric dark:text-paper">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={MAX_LENGTHS.email}
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="you@company.com"
            className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-60"
          />
          {errors.email && (
            <p id="email-error" role="alert" className="text-xs font-medium text-electric dark:text-paper">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Business Name (Optional) */}
        <div className="space-y-2">
          <label
            htmlFor="businessName"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-foreground"
          >
            Business / Brand Name{" "}
            <span className="text-muted-foreground font-normal normal-case">(Optional)</span>
          </label>
          <input
            id="businessName"
            name="business_name"
            type="text"
            maxLength={MAX_LENGTHS.businessName}
            value={form.businessName}
            onChange={(e) => handleChange("businessName", e.target.value)}
            aria-invalid={Boolean(errors.businessName)}
            aria-describedby={errors.businessName ? "businessName-error" : undefined}
            placeholder="Company or studio name"
            className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-60"
          />
          {errors.businessName && (
            <p id="businessName-error" role="alert" className="text-xs font-medium text-electric dark:text-paper">
              {errors.businessName}
            </p>
          )}
        </div>

        {/* Service Required */}
        <div className="space-y-2">
          <label
            htmlFor="serviceRequired"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-foreground"
          >
            Service Required <span className="text-electric dark:text-paper">*</span>
          </label>
          <select
            id="serviceRequired"
            name="service_required"
            required
            value={form.serviceRequired}
            onChange={(e) => handleChange("serviceRequired", e.target.value)}
            aria-invalid={Boolean(errors.serviceRequired)}
            aria-describedby={errors.serviceRequired ? "serviceRequired-error" : undefined}
            className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-60"
          >
            <option value="">Select a service...</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.serviceRequired && (
            <p id="serviceRequired-error" role="alert" className="text-xs font-medium text-electric dark:text-paper">
              {errors.serviceRequired}
            </p>
          )}
        </div>
      </div>

      {/* Project Description */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="projectDescription"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-foreground"
          >
            Project Description <span className="text-electric dark:text-paper">*</span>
          </label>
          <span className="text-[11px] font-mono text-muted-foreground">
            {form.projectDescription.length}/{MAX_LENGTHS.projectDescription}
          </span>
        </div>
        <textarea
          id="projectDescription"
          name="project_description"
          rows={4}
          required
          maxLength={MAX_LENGTHS.projectDescription}
          value={form.projectDescription}
          onChange={(e) => handleChange("projectDescription", e.target.value)}
          aria-invalid={Boolean(errors.projectDescription)}
          aria-describedby={errors.projectDescription ? "projectDescription-error" : undefined}
          placeholder="Tell me about your brand, deliverables needed, audience, and project goals..."
          className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-y disabled:opacity-60"
        />
        {errors.projectDescription && (
          <p id="projectDescription-error" role="alert" className="text-xs font-medium text-electric dark:text-paper">
            {errors.projectDescription}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Estimated Budget (Optional) */}
        <div className="space-y-2">
          <label
            htmlFor="estimatedBudget"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-foreground"
          >
            Estimated Budget{" "}
            <span className="text-muted-foreground font-normal normal-case">(Optional)</span>
          </label>
          <select
            id="estimatedBudget"
            name="estimated_budget"
            value={form.estimatedBudget}
            onChange={(e) => handleChange("estimatedBudget", e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-60"
          >
            <option value="">Not specified (Optional)</option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Expected Timeline (Optional) */}
        <div className="space-y-2">
          <label
            htmlFor="expectedTimeline"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-foreground"
          >
            Expected Timeline{" "}
            <span className="text-muted-foreground font-normal normal-case">(Optional)</span>
          </label>
          <select
            id="expectedTimeline"
            name="expected_timeline"
            value={form.expectedTimeline}
            onChange={(e) => handleChange("expectedTimeline", e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-60"
          >
            <option value="">Not specified (Optional)</option>
            {timelineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Optional Reference Links */}
      <div className="space-y-2">
        <label
          htmlFor="referenceLinks"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-foreground"
        >
          Reference Links{" "}
          <span className="text-muted-foreground font-normal normal-case">(Optional)</span>
        </label>
        <input
          id="referenceLinks"
          name="reference_links"
          type="text"
          maxLength={MAX_LENGTHS.referenceLinks}
          value={form.referenceLinks}
          onChange={(e) => handleChange("referenceLinks", e.target.value)}
          aria-invalid={Boolean(errors.referenceLinks)}
          aria-describedby={errors.referenceLinks ? "referenceLinks-error" : undefined}
          placeholder="https://example.com, https://instagram.com/brand"
          className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-60"
        />
        {errors.referenceLinks && (
          <p id="referenceLinks-error" role="alert" className="text-xs font-medium text-electric dark:text-paper">
            {errors.referenceLinks}
          </p>
        )}
      </div>

      {/* Optional Custom Google reCAPTCHA v2 Widget (when NEXT_PUBLIC_RECAPTCHA_SITE_KEY is set) */}
      {recaptchaSiteKey && (
        <div className="space-y-2">
          <Script
            src="https://www.google.com/recaptcha/api.js?render=explicit"
            strategy="afterInteractive"
            onLoad={mountRecaptchaWidget}
          />
          <div ref={recaptchaContainerRef} className="min-h-[78px]" />
          {errors.recaptcha && (
            <p id="recaptcha-error" role="alert" className="text-xs font-medium text-electric dark:text-paper">
              {errors.recaptcha}
            </p>
          )}
        </div>
      )}

      {/* Unverified External Return Notice (never assumes success from bfcache/pageshow) */}
      {status === "returned" && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-xl border border-electric/40 bg-secondary text-sm text-foreground leading-relaxed"
        >
          <AlertCircle className="w-4 h-4 text-electric dark:text-paper shrink-0 mt-0.5" />
          <p>
            Returned from Formspree&apos;s external verification page. Automatic confirmation isn&apos;t available after an off-site redirect&mdash;if Formspree did not confirm receipt on its screen, please submit again or email me directly at{" "}
            <a
              href="mailto:niranjanl.design@gmail.com"
              className="font-semibold text-electric dark:text-paper underline"
            >
              niranjanl.design@gmail.com
            </a>
            .
          </p>
        </div>
      )}

      {/* Submission Failure Alert */}
      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-xl border border-electric/40 bg-secondary text-sm text-foreground leading-relaxed"
        >
          <AlertCircle className="w-4 h-4 text-electric dark:text-paper shrink-0 mt-0.5" />
          <p>
            {errorDetail ? `${errorDetail} ` : "Your enquiry couldn't be submitted right now. "}
            Please try again or email me directly at{" "}
            <a
              href="mailto:niranjanl.design@gmail.com"
              className="font-semibold text-electric dark:text-paper underline"
            >
              niranjanl.design@gmail.com
            </a>
            .
          </p>
        </div>
      )}

      {/* Submit Button & Privacy Notice */}
      <div className="pt-2 space-y-4">
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-electric text-paper text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <span>Send Enquiry</span>
              <ArrowUpRight className="w-4 h-4" />
            </>
          )}
        </button>

        <p className="text-xs text-muted-foreground leading-relaxed">
          Your information will only be used to review and respond to your project enquiry. Please do not include passwords, payment details or other sensitive information.{" "}
          <Link
            href="/privacy"
            className="font-medium text-foreground hover:text-electric dark:hover:text-paper underline underline-offset-2 transition-colors"
          >
            Privacy Notice
          </Link>
        </p>
      </div>
    </form>
  )
}
