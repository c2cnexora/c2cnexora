import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { submitInterest, InterestPayload } from "../../services/interestService";
import { c2cNexoraLogo } from "../../assets/brand";

const defaultForm: InterestPayload = {
  email: "",
  fullName: "",
  mobileNumber: "",
  gender: "",
  city: "",
  course: "",
  currentSemester: "",
  yearOfPassing: "",
  primaryLanguages: "",
  programmingKnowledgeRating: "",
  workedOnProject: "",
  projectDescription: "",
  technologies: "",
  dailySessionCommitment: "",
  deadlineEnvironmentWillingness: "",
  dailyHours: "",
  primaryGoal: "",
  sixMonthPlan: "",
  declaration: false,
  group: "",
  collegeName: "",
};

export default function InterestApply() {
  const [form, setForm] = useState<InterestPayload>(defaultForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const updateField = (key: keyof InterestPayload, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      await submitInterest(form);
      setMessage("Thanks. Your interest is submitted. Please wait for official communication from C2C Nexora before expecting portal login access.");
      setForm(defaultForm);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f4efe4] px-4 py-8 sm:px-8 lg:px-16 lg:py-12">
      <section className="mx-auto max-w-5xl border border-black/20 bg-white shadow-[0_24px_70px_rgba(0,0,0,0.12)]">
        <header className="border-b border-black/15 bg-[#111] px-6 py-8 text-white sm:px-10">
          <Link to="/" className="inline-block">
            <img src={c2cNexoraLogo} alt="C2C Nexora" className="h-11 w-auto rounded-sm bg-[#f4efe4] p-1" />
          </Link>
          <p className="mt-2 text-xs text-white/70">
            <Link to="/" className="underline underline-offset-4">
              Back to Home
            </Link>
          </p>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">C2C Nexora Internship</p>
          <h1 className="mt-2 font-serif text-4xl leading-tight">Next Batch Interest Form</h1>
          <p className="mt-3 max-w-3xl text-sm text-white/80">
            First batch is currently running. Apply now if you want to join the upcoming cohort and train in an industry-level environment with frontend, backend, and database workflows.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6 px-6 py-8 sm:px-10">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Email Address" value={form.email} onChange={(v) => updateField("email", v)} type="email" required />
            <Input label="Full Name" value={form.fullName} onChange={(v) => updateField("fullName", v)} required />
            <Input label="Mobile Number (WhatsApp preferred)" value={form.mobileNumber} onChange={(v) => updateField("mobileNumber", v)} required />
            <Input label="Gender" value={form.gender} onChange={(v) => updateField("gender", v)} required />
            <Input label="City / Location / Village" value={form.city} onChange={(v) => updateField("city", v)} required />
            <Input label="College / University Name" value={form.collegeName} onChange={(v) => updateField("collegeName", v)} required />
            <Input label="Course" value={form.course} onChange={(v) => updateField("course", v)} required />
            <Input label="Current Semester" value={form.currentSemester} onChange={(v) => updateField("currentSemester", v)} required />
            <Input label="Year of Passing" value={form.yearOfPassing} onChange={(v) => updateField("yearOfPassing", v)} required />
            <Input label="Group" value={form.group} onChange={(v) => updateField("group", v)} required />
          </div>

          <TextArea label="Primary Programming Languages Known" value={form.primaryLanguages} onChange={(v) => updateField("primaryLanguages", v)} required />
          <Input label="Rate Your Programming Knowledge" value={form.programmingKnowledgeRating} onChange={(v) => updateField("programmingKnowledgeRating", v)} placeholder="Beginner / Intermediate / Advanced" required />
          <Input label="Have you worked on any project?" value={form.workedOnProject} onChange={(v) => updateField("workedOnProject", v)} placeholder="Yes / No" required />
          <TextArea label="If yes, briefly describe your project" value={form.projectDescription} onChange={(v) => updateField("projectDescription", v)} />
          <TextArea label="Technologies you are familiar with" value={form.technologies} onChange={(v) => updateField("technologies", v)} required />
          <Input
            label="Can you attend daily sessions and work on projects after class?"
            value={form.dailySessionCommitment}
            onChange={(v) => updateField("dailySessionCommitment", v)}
            placeholder="Yes / No"
            required
          />
          <Input
            label="Are you willing to work in a company-like environment with deadlines?"
            value={form.deadlineEnvironmentWillingness}
            onChange={(v) => updateField("deadlineEnvironmentWillingness", v)}
            placeholder="Yes / No"
            required
          />
          <Input label="How many hours can you dedicate daily?" value={form.dailyHours} onChange={(v) => updateField("dailyHours", v)} required />
          <TextArea label="Primary Goal of Joining" value={form.primaryGoal} onChange={(v) => updateField("primaryGoal", v)} required />
          <TextArea label="Your plan for next six months" value={form.sixMonthPlan} onChange={(v) => updateField("sixMonthPlan", v)} required />

          <label className="flex items-start gap-3 rounded-lg border border-black/20 bg-[#f9f4e8] p-3 text-sm text-black/80">
            <input
              type="checkbox"
              checked={form.declaration}
              onChange={(e) => updateField("declaration", e.target.checked)}
              className="mt-1 h-4 w-4"
            />
            <span>
              Declaration: I confirm that all details provided are true and I understand this form is an expression of interest for the next C2C Nexora internship batch.
            </span>
          </label>

          {error ? <p className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}
          {message ? <p className="border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</p> : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full border border-black bg-black px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-transparent hover:text-black disabled:opacity-70"
          >
            {loading ? "Submitting..." : "Submit Interest"}
          </button>
        </form>
      </section>
    </main>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="space-y-1">
      <span className="text-xs font-semibold uppercase tracking-[0.15em] text-black/70">{label}</span>
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-black/20 bg-white px-3 py-2 text-sm text-black outline-none focus:border-black"
      />
    </label>
  );
}

function TextArea({
  label,
  value,
  onChange,
  required,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <label className="space-y-1">
      <span className="text-xs font-semibold uppercase tracking-[0.15em] text-black/70">{label}</span>
      <textarea
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        className="w-full border border-black/20 bg-white px-3 py-2 text-sm text-black outline-none focus:border-black"
      />
    </label>
  );
}
