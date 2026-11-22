export function ContactFormPreview() {
  return (
    <section
      aria-labelledby="inquiry-heading"
      className="rounded-2xl border border-(--marketing-border) bg-white p-6 sm:p-8"
    >
      <h2
        id="inquiry-heading"
        className="text-2xl font-semibold text-(--marketing-brand-navy)"
      >
        Inquiry form preview
      </h2>
      <p id="form-status" className="mt-3 text-sm leading-6 text-slate-700">
        This is a visual preview only. Online submissions are disabled; no
        information is collected or sent.
      </p>
      <form
        aria-label="Inquiry form preview"
        className="mt-6 space-y-4"
        aria-describedby="form-status"
      >
        <fieldset disabled className="space-y-4">
          <legend className="sr-only">Inquiry details</legend>
          <div>
            <label
              htmlFor="full-name"
              className="text-sm font-medium text-(--marketing-brand-navy)"
            >
              Full name
            </label>
            <input
              id="full-name"
              name="fullName"
              autoComplete="name"
              className="mt-1.5 min-h-11 w-full rounded-lg border border-(--marketing-border) px-3 text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="business-email"
              className="text-sm font-medium text-(--marketing-brand-navy)"
            >
              Business email
            </label>
            <input
              id="business-email"
              name="businessEmail"
              type="email"
              autoComplete="email"
              className="mt-1.5 min-h-11 w-full rounded-lg border border-(--marketing-border) px-3 text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="company-name"
              className="text-sm font-medium text-(--marketing-brand-navy)"
            >
              Company
            </label>
            <input
              id="company-name"
              name="companyName"
              autoComplete="organization"
              className="mt-1.5 min-h-11 w-full rounded-lg border border-(--marketing-border) px-3 text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="solution-pillar"
              className="text-sm font-medium text-(--marketing-brand-navy)"
            >
              Solution area
            </label>
            <select
              id="solution-pillar"
              name="solutionPillar"
              defaultValue=""
              className="mt-1.5 min-h-11 w-full rounded-lg border border-(--marketing-border) bg-white px-3 text-sm"
            >
              <option value="" disabled>
                Select an area
              </option>
              <option value="bpo-services">BPO Services</option>
              <option value="saas-technology">SaaS & Technology</option>
              <option value="eor-workforce">EOR & Workforce</option>
              <option value="business-setup">Business Setup</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="inquiry-message"
              className="text-sm font-medium text-(--marketing-brand-navy)"
            >
              How can we help?
            </label>
            <textarea
              id="inquiry-message"
              name="message"
              rows={4}
              className="mt-1.5 w-full rounded-lg border border-(--marketing-border) p-3 text-sm"
            />
          </div>
          <div className="flex items-start gap-3">
            <input
              id="consent-accepted"
              name="consentAccepted"
              type="checkbox"
              className="mt-1 size-4 rounded border-(--marketing-border)"
            />
            <label
              htmlFor="consent-accepted"
              className="text-sm leading-6 text-(--marketing-text-body)"
            >
              Privacy consent wording pending legal review.
            </label>
          </div>
          <button
            type="submit"
            className="min-h-11 rounded-full bg-(--marketing-brand-royal) px-5 text-sm font-semibold text-white"
          >
            Send inquiry
          </button>
        </fieldset>
      </form>
    </section>
  );
}
