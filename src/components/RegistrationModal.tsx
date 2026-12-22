import { useState, type FormEvent } from 'react';
import { Check, ExternalLink, Trash2, X } from 'lucide-react';
import { DISTRICTS, OFFICIAL_RESOURCES } from '../data/bdjsoData';

export interface RegistrationRecord {
  registrationId: string;
  fullName: string;
  institution: string;
  district: string;
  studentClass: string;
  birthYear: number;
  medium: 'Bangla Medium' | 'English Version' | 'English Medium';
  questionLanguage: 'Bangla' | 'English';
  email: string;
  phone: string;
  category: string;
  ijsoEligible: boolean;
  submittedAt: string;
}

interface RegistrationModalProps {
  open: boolean;
  onClose: () => void;
  existingRecord: RegistrationRecord | null;
  onSaveRecord: (record: RegistrationRecord | null) => void;
  onOpenPayment?: () => void;
}

function inferCategory(studentClass: string): string {
  const num = Number(studentClass);
  if (num >= 3 && num <= 5) return 'Primary (Class 3–5)';
  if (num >= 6 && num <= 8) return 'Junior (Class 6–8)';
  return 'Secondary / Special (Class 9–11)';
}

export function RegistrationModal({
  open,
  onClose,
  existingRecord,
  onSaveRecord,
  onOpenPayment,
}: RegistrationModalProps) {
  const [fullName, setFullName] = useState('');
  const [institution, setInstitution] = useState('');
  const [district, setDistrict] = useState('Dhaka');
  const [studentClass, setStudentClass] = useState('9');
  const [birthYear, setBirthYear] = useState('2012');
  const [medium, setMedium] =
    useState<RegistrationRecord['medium']>('Bangla Medium');
  const [questionLanguage, setQuestionLanguage] =
    useState<'Bangla' | 'English'>('Bangla');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!open) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = fullName.trim();
    const trimmedSchool = institution.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const parsedBirth = Number(birthYear);

    if (trimmedName.length < 3) {
      setErrorMsg('Please enter the student’s full name.');
      return;
    }
    if (trimmedSchool.length < 3) {
      setErrorMsg('Please enter your school, college, or madrasah name.');
      return;
    }
    if (Number.isNaN(parsedBirth) || parsedBirth < 2006 || parsedBirth > 2019) {
      setErrorMsg('Enter a valid birth year between 2006 and 2019.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please provide a valid email address.');
      return;
    }
    if (!/^[0-9+\-\s]{9,15}$/.test(trimmedPhone)) {
      setErrorMsg('Please provide a valid guardian or student phone number.');
      return;
    }

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const record: RegistrationRecord = {
      registrationId: `BDJSO-2026-${randomDigits}`,
      fullName: trimmedName,
      institution: trimmedSchool,
      district,
      studentClass,
      birthYear: parsedBirth,
      medium,
      questionLanguage,
      email: trimmedEmail,
      phone: trimmedPhone,
      category: inferCategory(studentClass),
      ijsoEligible: parsedBirth >= 2011,
      submittedAt: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };

    onSaveRecord(record);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reg-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-border bg-card p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              12th BdJSO Digital Portal · Free Registration
            </p>
            <h2
              id="reg-modal-title"
              className="mt-1 font-display text-xl font-bold text-foreground"
            >
              {existingRecord
                ? 'Participant Registration Slip'
                : 'Student Registration'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration modal"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-primary/25 bg-primary/8 px-4 py-2.5 text-xs">
          <span className="text-foreground">
            Official National Exam Portal:{' '}
            <strong className="font-mono">online.bdjso.org</strong>
          </span>
          <a
            href={OFFICIAL_RESOURCES.registrationUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
          >
            <span>Open Official Site</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {existingRecord ? (
          <div className="mt-6 space-y-5">
            <div className="rounded-2xl border border-primary/35 bg-muted/40 p-5">
              <div className="flex items-center gap-2 text-xs font-bold text-primary">
                <Check className="h-4 w-4" />
                <span>Registration Slip Saved on This Device</span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                <div>
                  <div className="text-xs text-muted-foreground">
                    Registration ID
                  </div>
                  <div className="font-mono font-bold text-foreground tabular-nums">
                    {existingRecord.registrationId}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Category</div>
                  <div className="font-semibold text-foreground">
                    {existingRecord.category}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">
                    Participant
                  </div>
                  <div className="font-semibold text-foreground">
                    {existingRecord.fullName}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">
                    Institution
                  </div>
                  <div className="text-foreground">
                    {existingRecord.institution}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">
                    District, Medium &amp; Question Language
                  </div>
                  <div className="text-foreground">
                    {existingRecord.district} · {existingRecord.medium} ·{' '}
                    <span className="font-semibold text-primary">
                      {existingRecord.questionLanguage ?? 'Bangla'}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">
                    IJSO Selection Status
                  </div>
                  <div
                    className={
                      existingRecord.ijsoEligible
                        ? 'font-semibold text-primary'
                        : 'font-semibold text-amber-500'
                    }
                  >
                    {existingRecord.ijsoEligible
                      ? 'Eligible (Born >= 2011 Rule)'
                      : 'National Round Only'}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <button
                type="button"
                onClick={() => onSaveRecord(null)}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-muted-foreground hover:border-rose-500/40 hover:text-rose-500"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Register Another Student</span>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                {onOpenPayment && (
                  <button
                    type="button"
                    onClick={onOpenPayment}
                    className="min-h-[40px] cursor-pointer rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    Order Solution Books
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[40px] cursor-pointer rounded-full bg-primary px-6 py-2 text-xs font-semibold text-primary-foreground"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {errorMsg && (
              <div
                role="alert"
                className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-500"
              >
                {errorMsg}
              </div>
            )}

            <div>
              <label
                htmlFor="reg-fullname"
                className="block text-xs font-semibold text-foreground"
              >
                Student Full Name
              </label>
              <input
                id="reg-fullname"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Ayesha Siddiqua"
                className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="reg-school"
                className="block text-xs font-semibold text-foreground"
              >
                School / College / Madrasah
              </label>
              <input
                id="reg-school"
                type="text"
                required
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                placeholder="e.g. Rajshahi Collegiate School"
                className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="reg-class"
                  className="block text-xs font-semibold text-foreground"
                >
                  Class / Grade
                </label>
                <select
                  id="reg-class"
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value)}
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                >
                  {['3', '4', '5', '6', '7', '8', '9', '10', '11'].map(
                    (grade) => (
                      <option key={grade} value={grade}>
                        Class {grade}
                      </option>
                    ),
                  )}
                </select>
              </div>

              <div>
                <label
                  htmlFor="reg-birthyear"
                  className="block text-xs font-semibold text-foreground"
                >
                  Birth Year
                </label>
                <input
                  id="reg-birthyear"
                  type="number"
                  min={2006}
                  max={2019}
                  required
                  value={birthYear}
                  onChange={(e) => setBirthYear(e.target.value)}
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3 py-2 font-mono text-sm text-foreground tabular-nums focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-district"
                  className="block text-xs font-semibold text-foreground"
                >
                  District
                </label>
                <select
                  id="reg-district"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                >
                  {DISTRICTS.map((dist) => (
                    <option key={dist} value={dist}>
                      {dist}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-foreground">
                Question Paper Version
              </span>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {(
                  [
                    'Bangla Medium',
                    'English Version',
                    'English Medium',
                  ] as const
                ).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMedium(m)}
                    className={`min-h-[40px] cursor-pointer rounded-xl border px-2 py-2 text-xs font-semibold transition-colors ${
                      medium === m
                        ? 'border-primary bg-primary/15 text-primary'
                        : 'border-border bg-background text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-foreground">
                Preferred Question Language (প্রশ্ন কোন ভাষায় চান?)
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {(
                  [
                    { value: 'Bangla', label: 'Bangla (বাংলা প্রশ্ন)' },
                    { value: 'English', label: 'English (English Questions)' },
                  ] as const
                ).map((langOpt) => (
                  <button
                    key={langOpt.value}
                    type="button"
                    onClick={() => setQuestionLanguage(langOpt.value)}
                    className={`min-h-[40px] cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                      questionLanguage === langOpt.value
                        ? 'border-primary bg-primary/15 text-primary'
                        : 'border-border bg-background text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {langOpt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="reg-email"
                  className="block text-xs font-semibold text-foreground"
                >
                  Email Address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-phone"
                  className="block text-xs font-semibold text-foreground"
                >
                  Contact Phone
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3.5 py-2 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-border pt-4">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] cursor-pointer rounded-full border border-border px-5 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[42px] cursor-pointer rounded-full bg-primary px-6 py-2 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-90"
              >
                Generate Registration Slip
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
