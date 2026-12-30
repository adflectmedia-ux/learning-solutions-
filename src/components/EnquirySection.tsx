import { useEffect, useState, type FormEvent } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND, COURSE_SELECT_OPTIONS } from '../data/content';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  ENQUIRY_LIMITS,
  sanitizeEnquiryPayload,
  validateEnquiryInput,
  type EnquiryValidationErrors,
} from '../lib/validation';

interface EnquirySectionProps {
  selectedCourse: string;
  onCourseChange: (course: string) => void;
}

export function EnquirySection({
  selectedCourse,
  onCourseChange,
}: EnquirySectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interestedCourse, setInterestedCourse] = useState(
    selectedCourse || COURSE_SELECT_OPTIONS[0]
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (selectedCourse) {
      setInterestedCourse(selectedCourse);
    }
  }, [selectedCourse]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validateEnquiryInput({
      name,
      phone,
      email,
      interestedCourse,
      message,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const clean = sanitizeEnquiryPayload({
      name,
      phone,
      email,
      interestedCourse,
      message,
    });

    try {
      const docRef = await addDoc(collection(db, 'enquiries'), {
        name: clean.name,
        phone: clean.phone,
        email: clean.email,
        interestedCourse: clean.interestedCourse,
        message: clean.message,
        status: 'new',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setSubmittedRef(docRef.id.slice(0, 8).toUpperCase());
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, 'enquiries');
      } catch (wrapped) {
        const msg =
          error instanceof Error && error.message.includes('Quota exceeded')
            ? 'Our enquiry service has reached its daily limit. Please reach us directly on WhatsApp or phone below.'
            : 'We could not submit your enquiry right now. Please check your connection or message us directly on WhatsApp.';
        setSubmitError(msg);
        console.warn('Enquiry submission failed:', wrapped);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setSubmitError(null);
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Direct Contact Info Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-blue-700">Contact & Enquiry</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance">
              Ready to build real skills? Let us talk.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600 max-w-md">
              Ask about upcoming cohorts, syllabus fit, career roadmaps, or partnering with ADFLECT Business Solutions on a live digital project.
            </p>

            <div className="mt-9 space-y-4">
              <a
                href={BRAND.phoneHref}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-5 py-4 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-blue-700 shadow-xs border border-slate-200/80">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Call us directly</p>
                    <p className="font-mono text-sm font-medium text-slate-950 tabular-nums">
                      {BRAND.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </a>

              <a
                href={BRAND.emailHref}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-5 py-4 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-blue-700 shadow-xs border border-slate-200/80">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">Email enquiries</p>
                    <p className="truncate text-sm font-medium text-slate-950">
                      {BRAND.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              </a>

              <a
                href={BRAND.whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-cyan-200 bg-cyan-50/50 px-5 py-4 transition-colors hover:border-cyan-400 hover:bg-cyan-50"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-600 text-white">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-cyan-800">Fastest response</p>
                    <p className="text-sm font-semibold text-slate-950">
                      Chat on WhatsApp
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-cyan-700" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Enquiry Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
              {submittedRef ? (
                <div className="py-8 text-center">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-950">
                    Enquiry received
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-slate-600">
                    Thank you for reaching out to ADFLECT Learning Solutions. Our team will contact you shortly regarding{' '}
                    <span className="font-semibold text-slate-900">{interestedCourse}</span>.
                  </p>
                  <p className="mt-4 font-mono text-xs text-slate-500 tabular-nums">
                    Reference ID: {submittedRef}
                  </p>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <a
                      href={BRAND.whatsappChannel}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
                    >
                      Join WhatsApp Community
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center justify-center rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-slate-950">
                      Send an enquiry
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      All enquiries are stored securely and reviewed directly by our admissions team.
                    </p>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="mb-1.5 block text-sm font-medium text-slate-800"
                      >
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        required
                        maxLength={ENQUIRY_LIMITS.name.max}
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="e.g. Rohan Sharma"
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 ${
                          errors.name ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-white'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="mb-1.5 block text-sm font-medium text-slate-800"
                      >
                        Phone / WhatsApp <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        required
                        maxLength={ENQUIRY_LIMITS.phone.max}
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="+91 98765 43210"
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 ${
                          errors.phone ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-white'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="mb-1.5 block text-sm font-medium text-slate-800"
                      >
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        required
                        maxLength={ENQUIRY_LIMITS.email.max}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 ${
                          errors.email ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-white'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-course"
                        className="mb-1.5 block text-sm font-medium text-slate-800"
                      >
                        Interested Course <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="enquiry-course"
                        name="interestedCourse"
                        value={interestedCourse}
                        onChange={(e) => {
                          setInterestedCourse(e.target.value);
                          onCourseChange(e.target.value);
                          if (errors.interestedCourse) {
                            setErrors((prev) => ({ ...prev, interestedCourse: undefined }));
                          }
                        }}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                      >
                        {COURSE_SELECT_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.interestedCourse && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.interestedCourse}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label
                        htmlFor="enquiry-message"
                        className="text-sm font-medium text-slate-800"
                      >
                        Message or Learning Goal
                      </label>
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {message.length}/{ENQUIRY_LIMITS.message.max}
                      </span>
                    </div>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      maxLength={ENQUIRY_LIMITS.message.max}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder="Tell us about your current background, goals, or questions..."
                      className={`w-full resize-y rounded-lg border px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 ${
                        errors.message ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-white'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Submitting enquiry...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Submit Enquiry
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
