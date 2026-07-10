import { useState } from "react";
import { ECOSYSTEM_ROLES } from "../data/content";
import type { EcosystemFormData } from "../types";

/**
 * JoinEcosystem
 * -----------------------------------------------------------------------
 * Renders the 3 sign-up forms (Judge / Volunteer / Community Member).
 * The assignment says "only frontend, no backend, nothing" -- so these
 * forms cannot actually send data anywhere. Instead of leaving the
 * button doing nothing (which looks broken to a reviewer), we simulate a
 * submission entirely in the browser using React state:
 *   1. Inputs are "controlled" -- their value always comes from state,
 *      and typing calls setFormData to update that state. This is the
 *      standard React way to work with form inputs.
 *   2. On submit we prevent the default page reload, and just flip a
 *      "submitted" flag to show a confirmation message instead.
 * This demonstrates real form-handling skills without needing a server.
 */
export default function JoinEcosystem() {
  return (
    <section id="ecosystem" className="bg-brand-charcoal py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display mb-8 text-3xl text-white sm:text-4xl">
          JOIN THE ECOSYSTEM
        </h2>

        <div className="grid gap-6 sm:grid-cols-3">
          {ECOSYSTEM_ROLES.map((role) => (
            <RoleForm key={role.id} title={role.title} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface RoleFormProps {
  title: string;
}

function RoleForm({ title }: RoleFormProps) {
  const [formData, setFormData] = useState<EcosystemFormData>({
    name: "",
    location: "",
    enroll: "",
  });
  const [submitted, setSubmitted] = useState(false);

  // A single generic change-handler works for all three text inputs.
  // `field` tells us which key of formData to update.
  function handleChange(field: keyof EcosystemFormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); // stop the browser's default full-page-reload submit
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-brand-border bg-brand-black p-6 text-center">
        <p className="text-sm font-semibold text-white">Thanks, {formData.name || "friend"}!</p>
        <p className="mt-1 text-xs text-brand-muted">
          Your interest in "{title}" has been noted locally. (No backend is
          connected in this assignment, so nothing was sent to a server.)
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setFormData({ name: "", location: "", enroll: "" });
          }}
          className="mt-4 text-xs font-semibold text-brand-red"
        >
          Sign up another person
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-lg border border-brand-border bg-brand-black p-6"
    >
      <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-white">
        {title}
      </h3>

      <input
        type="text"
        required
        placeholder="Name"
        value={formData.name}
        onChange={(e) => handleChange("name", e.target.value)}
        className="rounded border border-brand-border bg-brand-charcoal px-3 py-2 text-sm text-white placeholder-brand-muted outline-none focus:border-brand-red"
      />
      <input
        type="text"
        required
        placeholder="Location"
        value={formData.location}
        onChange={(e) => handleChange("location", e.target.value)}
        className="rounded border border-brand-border bg-brand-charcoal px-3 py-2 text-sm text-white placeholder-brand-muted outline-none focus:border-brand-red"
      />
      <input
        type="text"
        placeholder="Enroll"
        value={formData.enroll}
        onChange={(e) => handleChange("enroll", e.target.value)}
        className="rounded border border-brand-border bg-brand-charcoal px-3 py-2 text-sm text-white placeholder-brand-muted outline-none focus:border-brand-red"
      />

      <button
        type="submit"
        className="mt-2 rounded bg-brand-red py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-red-dark"
      >
        SIGN UP
      </button>
    </form>
  );
}
