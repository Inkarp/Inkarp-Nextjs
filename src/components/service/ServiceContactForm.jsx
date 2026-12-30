"use client";

import { useState } from "react";
import { MdEmail, MdLocalPhone } from "react-icons/md";
import RecTag from "@/components/home/RecTag";
import FlaskDock, { SERVICE_FLASK_STOPS } from "@/components/home/FlaskDock";
import { collectTracking } from "@/lib/browserTracking";
import { postForm } from "@/lib/postForm";
import SubmitButton from "@/components/common/SubmitButton";
import { SERVICE_DESK } from "@/data/contactDirectory";
import DexterFormBuddy from "@/components/dexter/DexterFormBuddy";

const inputClass =
  "w-full border border-line-light bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink-soft/70 focus:border-red focus:ring-2 focus:ring-red/20";

function Field({ id, label, third = false, children }) {
  return (
    <div className={`min-w-0 ${third ? "md:col-span-2" : "md:col-span-3"}`}>
      <label className="mb-1.5 block text-xs font-semibold text-ink" htmlFor={id}>
        {label}
        <span aria-hidden="true" className="ml-0.5 text-red">
          *
        </span>
      </label>
      {children}
    </div>
  );
}

// `third`: country, state and city share one row; the rest go two to a row.
const serviceFields = [
  { name: "customerName", label: "Full name", autoComplete: "name" },
  { name: "companyName", label: "Company", autoComplete: "organization" },
  { name: "designation", label: "Designation", autoComplete: "organization-title" },
  { name: "department", label: "Department" },
  { name: "contactNumber", label: "Phone number", type: "tel", autoComplete: "tel" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "country", label: "Country", autoComplete: "country-name", third: true },
  { name: "state", label: "State", autoComplete: "address-level1", third: true },
  { name: "city", label: "City", autoComplete: "address-level2", third: true },
  { name: "instrumentName", label: "Instrument", placeholder: "Enter instrument name" },
  { name: "selectedModel", label: "Model", placeholder: "Enter model name or number" },
  { name: "serialNumber", label: "Serial number" },
  { name: "purchaseDate", label: "Purchase date", type: "date" },
];

function getInitialForm() {
  return { ...Object.fromEntries(serviceFields.map(({ name }) => [name, ""])), message: "" };
}

// `flask`: on wide screens, a landing spot left of the heading for the
// travelling sample (FlaskJourney) down the Service page.
export default function ServiceContactForm({ flask = false } = {}) {
  const [form, setForm] = useState(getInitialForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === "contactNumber") {
      setForm((current) => ({
        ...current,
        [name]: value.replace(/[^\d+()\-\s]/g, ""),
      }));
      return;
    }

    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: "", message: "" });

    if (serviceFields.some(({ name }) => !form[name].trim())) {
      setStatus({ type: "error", message: "Please fill all required fields (*)" });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await postForm("/api/forms", {
        body: JSON.stringify({ formType: "service", ...form, ...collectTracking() }),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data?.success) {
        setStatus({
          type: "success",
          message: "Request submitted successfully. Our Service Team will contact you shortly.",
        });
        setForm(getInitialForm());
      } else {
        setStatus({
          type: "error",
          message: data?.message || "Something went wrong. Please try again.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Server error. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-parchment-alt px-4 py-16 sm:px-6 lg:px-8" id="service-request" data-reveal>
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div className={flask ? "lg:flex lg:items-center lg:gap-6" : undefined}>
            {flask ? <FlaskDock className="hidden shrink-0 lg:block" stop={5} stops={SERVICE_FLASK_STOPS} /> : null}
            <div>
              <RecTag>Service Request</RecTag>
              <h2 className="text-[26px] font-semibold tracking-tight text-ink sm:text-4xl">
                Tell us what your instrument needs.
              </h2>
            </div>
          </div>
          <p className="max-w-[430px] text-sm leading-6 text-ink-soft">
            Fill out the form and our service team will get back to you shortly.
            Fields marked * are required.
          </p>
        </div>

        <form className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)]" onSubmit={handleSubmit}>
          <aside className="flex min-w-0 flex-col border border-line-light bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-red">
              Direct Support
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
              Reach the service desk.
            </h3>
            <p className="mt-3 text-sm leading-6 text-ink-soft">
              For urgent breakdowns or installation coordination, contact us directly.
            </p>

            <div className="mt-8 space-y-4">
              <a
                className="flex items-center gap-3 border border-line-light bg-parchment-alt p-4 text-sm text-ink transition hover:border-red hover:text-red"
                href={`mailto:${SERVICE_DESK.email}`}
              >
                <MdEmail className="size-5 shrink-0 text-red" />
                {SERVICE_DESK.email}
              </a>
              <a
                className="flex items-center gap-3 border border-line-light bg-parchment-alt p-4 text-sm text-ink transition hover:border-red hover:text-red"
                href={`tel:+91${SERVICE_DESK.phone}`}
              >
                <MdLocalPhone className="size-5 shrink-0 text-red" />
                {SERVICE_DESK.phone}
              </a>
            </div>

            <DexterFormBuddy
              avatarSize={176}
              className="mt-6 flex-1 flex-col justify-center bg-parchment-alt px-4 py-6 text-center"
              error={status.type === "error" ? status.message : ""}
              sending={isSubmitting}
              sent={status.type === "success"}
            />
          </aside>

          <div className="min-w-0 space-y-4 border border-line-light bg-white p-6 sm:p-8">
            <div className="grid gap-4 md:grid-cols-6">
              {serviceFields.map(({ name, label, type = "text", autoComplete, placeholder, third }) => (
                <Field id={`service-${name}`} key={name} label={label} third={third}>
                  <input
                    autoComplete={autoComplete}
                    className={inputClass}
                    id={`service-${name}`}
                    name={name}
                    onChange={handleChange}
                    placeholder={placeholder}
                    required
                    type={type}
                    value={form[name]}
                  />
                </Field>
              ))}
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink" htmlFor="service-message">
                Additional details (optional)
              </label>
              <textarea
                className={inputClass}
                id="service-message"
                name="message"
                onChange={handleChange}
                placeholder="Describe the issue or the service you need"
                rows={4}
                value={form.message}
              />
            </div>

            {/* Above the button, so it shows where the visitor has just tapped. */}
            {status.message ? (
              <div
                role="status"
                className={`border p-4 text-sm leading-6 ${
                  status.type === "success"
                    ? "border-green-300 bg-green-50 text-green-800"
                    : "border-red/30 bg-red/8 text-red"
                }`}
              >
                {status.message}
              </div>
            ) : null}

            <SubmitButton
              className="mt-2 inline-flex min-h-12 items-center justify-center gap-2 bg-red px-7 text-sm font-semibold text-white shadow-lg shadow-red/15 transition hover:bg-[#a3000e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red disabled:cursor-not-allowed disabled:opacity-70"
              doneLabel="Request sent"
              sending={isSubmitting}
              sendingLabel="Submitting..."
              succeeded={status.type === "success"}
            >
              Submit Request
            </SubmitButton>
          </div>
        </form>
      </div>
    </section>
  );
}
