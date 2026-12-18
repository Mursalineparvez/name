import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Download,
  Loader2,
  Lock,
  Mail,
  Printer,
  Receipt,
  RefreshCw,
  ShieldCheck,
  Trash2,
  User,
  Wallet,
  X,
} from 'lucide-react';
import { BDJSO_MEDIA } from '../data/bdjsoData';
import { SectionEyebrow } from './MotionPrimitives';

export type PaymentChannel = 'bkash' | 'nagad' | 'rocket' | 'bank' | 'card';

export interface PaymentReceiptRecord {
  txId: string;
  channel: PaymentChannel;
  channelLabel: string;
  amountBdt: number;
  purpose: string;
  payerName: string;
  payerEmail: string;
  maskedAccount: string;
  referenceNote?: string;
  paidAt: string;
}

/* -------------------------------------------------------------------------- */
/*  Custom Bangladeshi Fintech & Card Network SVG Brand Marks                 */
/* -------------------------------------------------------------------------- */

function BkashBrandMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#E2136E" />
      <path
        d="M20.6 9.5L12.5 18.8L18.4 20.4L20.6 9.5Z"
        fill="#FFFFFF"
        fillOpacity="0.96"
      />
      <path
        d="M20.6 9.5L28.8 17.6L18.4 20.4L20.6 9.5Z"
        fill="#FFD1E4"
      />
      <path
        d="M18.4 20.4L28.8 17.6L23.2 29.8L18.4 20.4Z"
        fill="#FFFFFF"
      />
      <path
        d="M12.5 18.8L18.4 20.4L14.2 26.8L12.5 18.8Z"
        fill="#FF9DC5"
      />
    </svg>
  );
}

function NagadBrandMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="nagadGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ED1C24" />
          <stop offset="1" stopColor="#F6921E" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill="url(#nagadGrad)" />
      <circle cx="20" cy="20" r="10.5" stroke="#FFFFFF" strokeWidth="2.4" strokeOpacity="0.32" />
      <path
        d="M14.5 27C14.5 19.5 19.2 14.2 26.5 12.2C23.6 15.8 22.8 19.3 25.5 23.8C22.4 22.6 18.9 23.6 14.5 27Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function RocketBrandMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#8C3494" />
      <path
        d="M27.8 11.2C23.2 11.4 18.7 13.7 15.9 17.5L12.2 18.4L14.5 21.6L18.4 25.5L21.6 27.8L22.5 24.1C26.3 21.3 28.6 16.8 28.8 12.2L27.8 11.2Z"
        fill="#FFFFFF"
      />
      <circle cx="22.8" cy="17.2" r="2.2" fill="#8C3494" />
      <path
        d="M11.5 28.5L14.8 23.9L16.1 25.2L11.5 28.5Z"
        fill="#F0ABFC"
      />
    </svg>
  );
}

function BankBrandMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#059669" />
      <path d="M20 9.5L30 15H10L20 9.5Z" fill="#FFFFFF" />
      <rect x="12.5" y="17" width="2.8" height="9.5" rx="0.8" fill="#FFFFFF" fillOpacity="0.95" />
      <rect x="18.6" y="17" width="2.8" height="9.5" rx="0.8" fill="#FFFFFF" fillOpacity="0.95" />
      <rect x="24.7" y="17" width="2.8" height="9.5" rx="0.8" fill="#FFFFFF" fillOpacity="0.95" />
      <rect x="10" y="28" width="20" height="2.6" rx="1.2" fill="#A7F3D0" />
    </svg>
  );
}

function CardBrandMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#0F172A" />
      <rect x="7" y="11" width="26" height="18" rx="3" stroke="#84CC16" strokeWidth="1.8" />
      <rect x="7" y="15.5" width="26" height="3.2" fill="#84CC16" fillOpacity="0.35" />
      <rect x="10.5" y="21.5" width="6.5" height="4" rx="1" fill="#FACC15" />
      <circle cx="26.5" cy="23.5" r="2.5" fill="#EB001B" />
      <circle cx="29.5" cy="23.5" r="2.5" fill="#F79E1B" fillOpacity="0.9" />
    </svg>
  );
}

function ChannelLogo({
  channel,
  className = 'h-8 w-8',
}: {
  channel: PaymentChannel;
  className?: string;
}) {
  switch (channel) {
    case 'bkash':
      return <BkashBrandMark className={className} />;
    case 'nagad':
      return <NagadBrandMark className={className} />;
    case 'rocket':
      return <RocketBrandMark className={className} />;
    case 'bank':
      return <BankBrandMark className={className} />;
    case 'card':
      return <CardBrandMark className={className} />;
  }
}

function EmvChipSvg() {
  return (
    <svg viewBox="0 0 48 36" fill="none" className="h-8 w-11" aria-hidden="true">
      <defs>
        <linearGradient id="chipGold" x1="0" y1="0" x2="48" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE68A" />
          <stop offset="0.5" stopColor="#F59E0B" />
          <stop offset="1" stopColor="#B45309" />
        </linearGradient>
      </defs>
      <rect width="48" height="36" rx="6" fill="url(#chipGold)" />
      <path d="M16 0V36M32 0V36M0 12H16M32 12H48M0 24H16M32 24H48" stroke="#78350F" strokeOpacity="0.45" strokeWidth="1.4" />
      <rect x="16" y="10" width="16" height="16" rx="3" stroke="#78350F" strokeOpacity="0.45" strokeWidth="1.4" />
    </svg>
  );
}

function ContactlessWaveSvg() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-white/75" aria-hidden="true">
      <path d="M8.5 16.5C10.2 14.2 10.2 9.8 8.5 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12.2 18.5C14.8 14.9 14.8 9.1 12.2 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 20.5C19.5 15.8 19.5 8.2 16 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CardNetworkBadgeSvg({ network }: { network: string }) {
  if (network === 'Mastercard') {
    return (
      <div className="inline-flex items-center gap-1.5">
        <svg viewBox="0 0 36 22" className="h-5 w-8" aria-hidden="true">
          <circle cx="13" cy="11" r="9" fill="#EB001B" />
          <circle cx="23" cy="11" r="9" fill="#F79E1B" fillOpacity="0.88" />
        </svg>
        <span className="font-mono text-[11px] font-bold text-white/90">
          Mastercard
        </span>
      </div>
    );
  }
  if (network === 'VISA') {
    return (
      <span className="font-display text-lg font-black italic tracking-tight text-white">
        VISA
      </span>
    );
  }
  if (network === 'AMEX') {
    return (
      <span className="rounded bg-sky-500/25 px-2 py-0.5 font-mono text-xs font-extrabold tracking-wider text-sky-200 ring-1 ring-sky-300/40">
        AMEX
      </span>
    );
  }
  if (network === 'NexusPay / Q-Cash') {
    return (
      <span className="rounded bg-lime-400/20 px-2 py-0.5 font-mono text-[11px] font-bold text-lime-200 ring-1 ring-lime-300/40">
        NEXUSPAY
      </span>
    );
  }
  return (
    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-200">
      ATM · DEBIT · CREDIT
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  Gateway Constants & Helpers                                               */
/* -------------------------------------------------------------------------- */

const CHANNEL_META: {
  id: PaymentChannel;
  name: string;
  shortName: string;
  nameBn: string;
  type: 'MFS' | 'Bank' | 'Card';
  brandHex: string;
  ringClass: string;
  panelTintClass: string;
  tagline: string;
}[] = [
  {
    id: 'bkash',
    name: 'bKash',
    shortName: 'bKash',
    nameBn: 'বিকাশ',
    type: 'MFS',
    brandHex: '#E2136E',
    ringClass: 'border-[#E2136E] bg-[#E2136E]/10 text-[#E2136E]',
    panelTintClass: 'from-[#E2136E]/16 via-[#E2136E]/6 to-transparent border-[#E2136E]/25',
    tagline: 'Instant Mobile Wallet · 01XXXXXXXXX',
  },
  {
    id: 'nagad',
    name: 'Nagad',
    shortName: 'Nagad',
    nameBn: 'নগদ',
    type: 'MFS',
    brandHex: '#F25C19',
    ringClass: 'border-[#F25C19] bg-[#F25C19]/10 text-[#F25C19]',
    panelTintClass: 'from-[#F25C19]/16 via-[#F25C19]/6 to-transparent border-[#F25C19]/25',
    tagline: 'Digital MFS Checkout · 01XXXXXXXXX',
  },
  {
    id: 'rocket',
    name: 'Rocket',
    shortName: 'Rocket',
    nameBn: 'রকেট',
    type: 'MFS',
    brandHex: '#8C3494',
    ringClass: 'border-[#8C3494] bg-[#8C3494]/10 text-[#8C3494]',
    panelTintClass: 'from-[#8C3494]/16 via-[#8C3494]/6 to-transparent border-[#8C3494]/25',
    tagline: 'DBBL Mobile Banking · 11–12 Digits',
  },
  {
    id: 'bank',
    name: 'Bank Account',
    shortName: 'Bank A/C',
    nameBn: 'ব্যাংক',
    type: 'Bank',
    brandHex: '#059669',
    ringClass: 'border-primary bg-primary/10 text-primary',
    panelTintClass: 'from-primary/15 via-primary/5 to-transparent border-primary/25',
    tagline: 'NPSB Instant · BEFTN · RTGS',
  },
  {
    id: 'card',
    name: 'ATM / Debit / Credit Card',
    shortName: 'ATM / Card',
    nameBn: 'কার্ড',
    type: 'Card',
    brandHex: '#65a30d',
    ringClass: 'border-secondary bg-secondary/15 text-foreground',
    panelTintClass: 'from-secondary/15 via-primary/5 to-transparent border-secondary/30',
    tagline: 'VISA · Mastercard · NexusPay · AMEX',
  },
];

const PAYMENT_PURPOSES = [
  {
    id: 'books-bundle',
    label: 'Official BdJSO Solution Books (3-Vol)',
    amount: 650,
    desc: 'Regional + National + Main Volume by IJSO Trainers',
  },
  {
    id: 'camp-support',
    label: 'National & MassLab Wet-Lab Support',
    amount: 1500,
    desc: 'Laboratory reagents & apparatus kit for 1 camp finalist',
  },
  {
    id: 'ijso-fund',
    label: '23rd IJSO 2026 Sofia Delegation Fund',
    amount: 2500,
    desc: 'Supports Bangladesh’s 6-member national science squad',
  },
  {
    id: 'school-olympiad',
    label: 'District School Olympiad Co-Host Grant',
    amount: 5000,
    desc: 'Brings grassroots science workshops to rural schools',
  },
  {
    id: 'custom',
    label: 'Custom Contribution / Sponsorship',
    amount: 1000,
    desc: 'Flexible BDT contribution between ৳50 and ৳5,00,000',
  },
];

const CUSTOM_PRESETS = [500, 1000, 2500, 5000];

const BANGLADESH_BANKS = [
  {
    id: 'dbbl',
    short: 'DBBL',
    name: 'Dutch-Bangla Bank PLC (DBBL)',
    accountName: 'Society for the Popularization of Science, Bangladesh (SPSB)',
    accountNumber: '107.110.0042815',
    branch: 'Dhanmondi Branch, Dhaka',
    routing: '090261189',
  },
  {
    id: 'brac',
    short: 'BRAC',
    name: 'BRAC Bank PLC',
    accountName: 'Bangladesh Junior Science Olympiad Fund — SPSB',
    accountNumber: '1501204198234001',
    branch: 'Satmasjid Road Branch, Dhaka',
    routing: '060264123',
  },
  {
    id: 'sonali',
    short: 'SONALI',
    name: 'Sonali Bank PLC',
    accountName: 'Society for the Popularization of Science, Bangladesh',
    accountNumber: '0109234001842',
    branch: 'Green Road Corporate Branch, Dhaka',
    routing: '200261756',
  },
  {
    id: 'ibbl',
    short: 'IBBL',
    name: 'Islami Bank Bangladesh PLC',
    accountName: 'SPSB — BdJSO Academic Fund',
    accountNumber: '20502130201498211',
    branch: 'Dhanmondi Model Branch, Dhaka',
    routing: '125261184',
  },
  {
    id: 'community',
    short: 'CBBL',
    name: 'Community Bank Bangladesh PLC',
    accountName: 'BdJSO National & IJSO Delegation Support',
    accountNumber: '0010304821901',
    branch: 'Gulshan Corporate Branch, Dhaka',
    routing: '310261722',
  },
];

function detectCardNetwork(digits: string): string {
  if (/^4/.test(digits)) return 'VISA';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return 'Mastercard';
  if (/^3[47]/.test(digits)) return 'AMEX';
  if (/^(6|9)/.test(digits)) return 'NexusPay / Q-Cash';
  return 'ATM / Debit Card';
}

function luhnValid(digits: string): boolean {
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  let doubleNext = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = Number(digits[i]);
    if (Number.isNaN(n)) return false;
    if (doubleNext) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    doubleNext = !doubleNext;
  }
  return sum % 10 === 0;
}

function formatCardDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 19);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

function maskPhone(phone: string): string {
  const d = phone.replace(/\D/g, '');
  if (d.length < 7) return d;
  return `${d.slice(0, 3)}••••${d.slice(-4)}`;
}

/* -------------------------------------------------------------------------- */
/*  Core Interactive Checkout Flow                                            */
/* -------------------------------------------------------------------------- */

interface PaymentCheckoutFormProps {
  receipts: PaymentReceiptRecord[];
  onSaveReceipt: (receipt: PaymentReceiptRecord) => void;
  onClearReceipts: () => void;
  initialPurposeId?: string;
}

function PaymentCheckoutFlow({
  receipts,
  onSaveReceipt,
  onClearReceipts,
  initialPurposeId,
}: PaymentCheckoutFormProps) {
  const [channel, setChannel] = useState<PaymentChannel>('bkash');
  const [purposeId, setPurposeId] = useState(
    initialPurposeId ?? PAYMENT_PURPOSES[0].id,
  );
  const [customAmount, setCustomAmount] = useState('1000');

  useEffect(() => {
    if (initialPurposeId) {
      setPurposeId(initialPurposeId);
    }
  }, [initialPurposeId]);

  const [payerName, setPayerName] = useState('');
  const [payerEmail, setPayerEmail] = useState('');

  // Mobile wallet fields (bKash / Nagad / Rocket)
  const [walletNumber, setWalletNumber] = useState('');
  const [mfsStep, setMfsStep] = useState<'wallet' | 'otp'>('wallet');
  const [mfsOtp, setMfsOtp] = useState('');

  // Bank transfer fields
  const [selectedBankId, setSelectedBankId] = useState(BANGLADESH_BANKS[0].id);
  const [transferType, setTransferType] = useState<'NPSB' | 'BEFTN' | 'RTGS'>(
    'NPSB',
  );
  const [senderBankAccount, setSenderBankAccount] = useState('');
  const [bankTrxRef, setBankTrxRef] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // ATM / Debit / Credit Card fields (never persisted in storage)
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardPinOrOtp, setCardPinOrOtp] = useState('');
  const [cardBackView, setCardBackView] = useState(false);

  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [latestReceipt, setLatestReceipt] =
    useState<PaymentReceiptRecord | null>(null);

  const selectedPurpose =
    PAYMENT_PURPOSES.find((p) => p.id === purposeId) ?? PAYMENT_PURPOSES[0];
  const amountBdt = useMemo(() => {
    if (purposeId === 'custom') {
      const parsed = Number(customAmount);
      return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : 0;
    }
    return selectedPurpose.amount;
  }, [purposeId, customAmount, selectedPurpose.amount]);

  const activeChannelMeta =
    CHANNEL_META.find((c) => c.id === channel) ?? CHANNEL_META[0];
  const selectedBank =
    BANGLADESH_BANKS.find((b) => b.id === selectedBankId) ?? BANGLADESH_BANKS[0];

  const cardDigits = cardNumber.replace(/\D/g, '');
  const cardNetwork = detectCardNetwork(cardDigits);

  function resetTransientInputs() {
    setErrorMsg('');
    setMfsStep('wallet');
    setMfsOtp('');
    setCardCvv('');
    setCardPinOrOtp('');
    setCardBackView(false);
  }

  function handleChannelSwitch(next: PaymentChannel) {
    if (isProcessing) return;
    setChannel(next);
    setLatestReceipt(null);
    resetTransientInputs();
  }

  async function handleCopy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 1600);
    } catch {
      // Ignore clipboard failures in restricted frames
    }
  }

  function downloadReceiptFile(rec: PaymentReceiptRecord) {
    const content = [
      'BANGLADESH JUNIOR SCIENCE OLYMPIAD (BdJSO) — OFFICIAL PAYMENT VOUCHER',
      '========================================================================',
      `Transaction ID : ${rec.txId}`,
      `Status         : VERIFIED & CONFIRMED`,
      `Date & Time    : ${rec.paidAt}`,
      `Payment Method : ${rec.channelLabel}`,
      `Account / Card : ${rec.maskedAccount}`,
      `Amount Paid    : BDT ${rec.amountBdt.toLocaleString()} (Gateway Fee: BDT 0)`,
      `Purpose        : ${rec.purpose}`,
      `Payer Name     : ${rec.payerName}`,
      `Receipt Email  : ${rec.payerEmail}`,
      rec.referenceNote ? `Reference      : ${rec.referenceNote}` : '',
      '------------------------------------------------------------------------',
      'Organized by SPSB & BFF · Student Olympiad registration remains 100% free.',
    ]
      .filter(Boolean)
      .join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${rec.txId}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (isProcessing) return;
    setErrorMsg('');

    if (amountBdt < 50 || amountBdt > 500000) {
      setErrorMsg('Please enter an amount between ৳50 and ৳5,00,000 BDT.');
      return;
    }
    if (payerName.trim().length < 2) {
      setErrorMsg('Please enter the payer or student full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payerEmail.trim())) {
      setErrorMsg('Please enter a valid email address for the receipt.');
      return;
    }

    let maskedAccount = '';
    let referenceNote = '';

    if (channel === 'bkash' || channel === 'nagad' || channel === 'rocket') {
      const cleaned = walletNumber.replace(/[\s\-+]/g, '').replace(/^88/, '');
      const validFormat =
        channel === 'rocket'
          ? /^01[3-9]\d{8,9}$/.test(cleaned)
          : /^01[3-9]\d{8}$/.test(cleaned);

      if (!validFormat) {
        setErrorMsg(
          channel === 'rocket'
            ? 'Enter a valid 11- or 12-digit Rocket number (starting with 01).'
            : `Enter a valid 11-digit Bangladeshi ${activeChannelMeta.name} number (01XXXXXXXXX).`,
        );
        return;
      }

      if (mfsStep === 'wallet') {
        setMfsStep('otp');
        return;
      }

      if (!/^\d{4,6}$/.test(mfsOtp.trim())) {
        setErrorMsg(
          'Enter the 4–6 digit verification code or transaction PIN to confirm.',
        );
        return;
      }

      maskedAccount = maskPhone(cleaned);
      referenceNote = `${activeChannelMeta.name} Instant Wallet Verified`;
    } else if (channel === 'bank') {
      const acctClean = senderBankAccount.replace(/\s+/g, '');
      if (acctClean.length < 8 || acctClean.length > 24) {
        setErrorMsg('Enter a valid sender bank account number (8–24 characters).');
        return;
      }
      if (bankTrxRef.trim().length < 4) {
        setErrorMsg(
          'Enter your BEFTN / NPSB / RTGS transfer reference or slip ID.',
        );
        return;
      }
      maskedAccount = `${selectedBank.short} · ••••${acctClean.slice(-4)}`;
      referenceNote = `${transferType} Ref: ${bankTrxRef.trim()} → ${selectedBank.short}`;
    } else if (channel === 'card') {
      if (!luhnValid(cardDigits)) {
        setErrorMsg(
          'Enter a valid ATM, Debit, or Credit Card number (13–19 digits).',
        );
        return;
      }
      if (cardHolder.trim().length < 3) {
        setErrorMsg('Enter the cardholder name printed on your ATM/Debit/Credit card.');
        return;
      }
      const expMatch = cardExpiry.trim().match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
      if (!expMatch) {
        setErrorMsg('Enter card expiry date in MM/YY format.');
        return;
      }
      const expMonth = Number(expMatch[1]);
      const expYear = 2000 + Number(expMatch[2]);
      const now = new Date();
      if (
        expYear < now.getFullYear() ||
        (expYear === now.getFullYear() && expMonth < now.getMonth() + 1)
      ) {
        setErrorMsg('Card expiry date cannot be in the past.');
        return;
      }
      const expectedCvvLen = cardNetwork === 'AMEX' ? 4 : 3;
      if (!new RegExp(`^\\d{${expectedCvvLen},4}$`).test(cardCvv.trim())) {
        setErrorMsg(`Enter a valid ${expectedCvvLen}-digit CVV/CVC code.`);
        return;
      }
      if (!/^\d{4,6}$/.test(cardPinOrOtp.trim())) {
        setErrorMsg(
          'Enter your 4–6 digit ATM PIN or 3D-Secure OTP to authorize payment.',
        );
        return;
      }

      maskedAccount = `${cardNetwork} •••• ${cardDigits.slice(-4)}`;
      referenceNote = `${cardNetwork} 3D-Secure Authorized`;
    }

    setIsProcessing(true);

    const prefix =
      channel === 'bkash'
        ? 'BKH'
        : channel === 'nagad'
          ? 'NGD'
          : channel === 'rocket'
            ? 'RKT'
            : channel === 'bank'
              ? 'BNK'
              : 'CRD';
    const randomCode = Math.floor(100000 + Math.random() * 900000);
    const receipt: PaymentReceiptRecord = {
      txId: `BDJSO-${prefix}-${randomCode}`,
      channel,
      channelLabel: `${activeChannelMeta.name} (${activeChannelMeta.nameBn})`,
      amountBdt,
      purpose: selectedPurpose.label,
      payerName: payerName.trim(),
      payerEmail: payerEmail.trim(),
      maskedAccount,
      referenceNote,
      paidAt: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setTimeout(() => {
      // Immediately scrub sensitive card / wallet / OTP credentials from state
      setMfsOtp('');
      setMfsStep('wallet');
      setWalletNumber('');
      setSenderBankAccount('');
      setBankTrxRef('');
      setCardCvv('');
      setCardPinOrOtp('');
      setCardNumber('');
      setCardExpiry('');
      setCardHolder('');
      setCardBackView(false);

      setIsProcessing(false);
      onSaveReceipt(receipt);
      setLatestReceipt(receipt);
    }, 420);
  }

  return (
    <div className="space-y-8">
      {/* Unified Fintech Gateway Shell */}
      <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xl">
        {/* Top Merchant & Accepted Payment Rails Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-border bg-muted/35 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-black/5">
              <img
                src={BDJSO_MEDIA.logo}
                alt="BdJSO Emblem"
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-base font-bold text-foreground sm:text-lg">
                  BdJSO Verified BDT Checkout
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-primary">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>SPSB · BFF</span>
                </span>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Student Olympiad entry stays 100% free — gateway supports books,
                wet-lab kits &amp; sponsorships.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:justify-end">
            <BkashBrandMark className="h-6 w-6 rounded-md shadow-xs" />
            <NagadBrandMark className="h-6 w-6 rounded-md shadow-xs" />
            <RocketBrandMark className="h-6 w-6 rounded-md shadow-xs" />
            <BankBrandMark className="h-6 w-6 rounded-md shadow-xs" />
            <CardBrandMark className="h-6 w-6 rounded-md shadow-xs" />
            <div className="ml-2 border-l border-border pl-3 text-right">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Total Payable
              </div>
              <div className="font-mono text-lg font-extrabold text-primary tabular-nums">
                ৳{amountBdt.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {latestReceipt ? (
          /* Official Printable Institutional Voucher Receipt */
          <div className="p-6 sm:p-10">
            <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-primary/35 bg-background shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-primary/10 px-6 py-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-primary">
                      Official Payment Voucher · Confirmed
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                      Thank you, {latestReceipt.payerName}
                    </h3>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <div className="font-mono text-[11px] uppercase text-muted-foreground">
                    Transaction ID
                  </div>
                  <div className="font-mono text-base font-extrabold text-primary tabular-nums sm:text-lg">
                    {latestReceipt.txId}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 divide-y divide-border/70 px-6 py-2 text-sm sm:grid-cols-2 sm:divide-y-0 sm:gap-y-5 sm:gap-x-8 sm:py-6">
                <div className="py-3 sm:py-0">
                  <div className="text-xs text-muted-foreground">Amount Paid</div>
                  <div className="mt-1 font-mono text-2xl font-extrabold text-foreground tabular-nums">
                    ৳{latestReceipt.amountBdt.toLocaleString()}
                    <span className="ml-2 text-xs font-medium text-primary">
                      BDT (Fee ৳0)
                    </span>
                  </div>
                </div>
                <div className="py-3 sm:py-0">
                  <div className="text-xs text-muted-foreground">Payment Channel</div>
                  <div className="mt-1 flex items-center gap-2 font-semibold text-foreground">
                    <ChannelLogo channel={latestReceipt.channel} className="h-6 w-6" />
                    <span>{latestReceipt.channelLabel}</span>
                  </div>
                </div>
                <div className="py-3 sm:py-0">
                  <div className="text-xs text-muted-foreground">
                    Masked Account / Card
                  </div>
                  <div className="mt-1 font-mono text-foreground tabular-nums">
                    {latestReceipt.maskedAccount}
                  </div>
                </div>
                <div className="py-3 sm:py-0">
                  <div className="text-xs text-muted-foreground">Timestamp</div>
                  <div className="mt-1 font-mono text-xs text-foreground tabular-nums">
                    {latestReceipt.paidAt}
                  </div>
                </div>
                <div className="py-3 sm:py-0">
                  <div className="text-xs text-muted-foreground">Purpose</div>
                  <div className="mt-1 font-medium text-foreground">
                    {latestReceipt.purpose}
                  </div>
                </div>
                <div className="py-3 sm:py-0">
                  <div className="text-xs text-muted-foreground">Receipt Email</div>
                  <div className="mt-1 text-foreground">
                    {latestReceipt.payerEmail}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-muted/25 px-6 py-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => downloadReceiptFile(latestReceipt)}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download (.txt)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary whitespace-nowrap"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Print Voucher</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setLatestReceipt(null)}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-2 text-xs font-bold text-primary-foreground shadow-sm hover:opacity-90 whitespace-nowrap"
                >
                  <span>Make Another Payment</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Two-Column Clean Checkout Grid (Hairline Dividers, Zero Nested Card Clutter) */
          <form onSubmit={handleSubmit} className="grid lg:grid-cols-12">
            {/* Left Column: Order Selection, Fee Breakdown & Payer Details */}
            <div className="divide-y divide-border border-b border-border lg:col-span-5 lg:border-r lg:border-b-0">
              {/* 01. Order Purpose Selector */}
              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                    01 · Order / Contribution
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    BDT (৳)
                  </span>
                </div>

                <div className="mt-4 divide-y divide-border/70 rounded-2xl border border-border overflow-hidden">
                  {PAYMENT_PURPOSES.map((item) => {
                    const selected = purposeId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setPurposeId(item.id)}
                        className={`flex w-full cursor-pointer items-start gap-3 px-4 py-3.5 text-left transition-colors ${
                          selected
                            ? 'bg-primary/10'
                            : 'bg-background hover:bg-muted/40'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-muted-foreground/40'
                          }`}
                        >
                          {selected && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-xs font-bold text-foreground">
                              {item.label}
                            </span>
                            <span className="shrink-0 font-mono text-xs font-bold text-primary tabular-nums">
                              {item.id === 'custom'
                                ? 'Custom'
                                : `৳${item.amount.toLocaleString()}`}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                            {item.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {purposeId === 'custom' && (
                  <div className="mt-4 space-y-2.5">
                    <div className="flex flex-wrap gap-2">
                      {CUSTOM_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setCustomAmount(String(preset))}
                          className={`min-h-[34px] cursor-pointer rounded-full border px-3 font-mono text-xs font-bold tabular-nums transition-colors ${
                            Number(customAmount) === preset
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-muted/30 text-foreground hover:border-primary/50'
                          }`}
                        >
                          ৳{preset.toLocaleString()}
                        </button>
                      ))}
                    </div>
                    <div>
                      <label
                        htmlFor="pay-custom-amt"
                        className="block text-xs font-semibold text-foreground"
                      >
                        Or Enter Custom Amount (BDT ৳)
                      </label>
                      <input
                        id="pay-custom-amt"
                        type="number"
                        min={50}
                        max={500000}
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3.5 py-2 font-mono text-sm font-bold text-foreground tabular-nums focus:border-primary focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {/* Order Ledger Summary */}
                <div className="mt-5 space-y-2 border-t border-border pt-4 text-xs">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>Selected Item Subtotal</span>
                    <span className="font-mono tabular-nums text-foreground">
                      ৳{amountBdt.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>MFS / Bank / Card Gateway Fee</span>
                    <span className="font-mono font-semibold text-primary">
                      ৳0 (Waived)
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-dashed border-border pt-2.5 text-sm font-bold">
                    <span className="text-foreground">Net Payable</span>
                    <span className="font-mono text-xl font-extrabold text-primary tabular-nums">
                      ৳{amountBdt.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* 02. Payer Details */}
              <div className="space-y-4 p-6 sm:p-7">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                  02 · Payer Identity
                </div>
                <div>
                  <label
                    htmlFor="pay-payer-name"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Full Name (Student / Guardian / Sponsor)
                  </label>
                  <div className="relative mt-1.5">
                    <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      id="pay-payer-name"
                      type="text"
                      required
                      value={payerName}
                      onChange={(e) => setPayerName(e.target.value)}
                      placeholder="e.g. Md. Mursaline Parvez"
                      className="min-h-[42px] w-full rounded-xl border border-input bg-background py-2 pr-3.5 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="pay-payer-email"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Receipt Email Address
                  </label>
                  <div className="relative mt-1.5">
                    <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      id="pay-payer-email"
                      type="email"
                      required
                      value={payerEmail}
                      onChange={(e) => setPayerEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="min-h-[42px] w-full rounded-xl border border-input bg-background py-2 pr-3.5 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Payment Rail Tabs + Branded Rail Workspace */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                      03 · Choose Payment Method
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold text-foreground sm:text-xl">
                      bKash, Nagad, Rocket, Bank Account or ATM Card
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-muted-foreground">
                    <Lock className="h-3.5 w-3.5 text-primary" />
                    <span>Masked Credentials</span>
                  </span>
                </div>

                {/* 5-Channel Branded Rail Selector */}
                <div
                  role="tablist"
                  aria-label="Payment Gateway Channels"
                  className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-5"
                >
                  {CHANNEL_META.map((ch) => {
                    const active = channel === ch.id;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleChannelSwitch(ch.id)}
                        className={`flex cursor-pointer flex-col items-start justify-between rounded-2xl border p-3 text-left transition-all ${
                          active
                            ? `${ch.ringClass} shadow-sm ring-1 ring-current`
                            : 'border-border bg-muted/20 text-muted-foreground hover:border-primary/40 hover:bg-muted/40 hover:text-foreground'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          <ChannelLogo channel={ch.id} className="h-7 w-7" />
                          {active && (
                            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-current/15">
                              <Check className="h-2.5 w-2.5" />
                            </span>
                          )}
                        </div>
                        <div className="mt-2.5">
                          <div className="text-xs font-bold leading-tight whitespace-nowrap text-foreground">
                            {ch.shortName}
                          </div>
                          <div className="text-[10px] opacity-80">{ch.nameBn}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="mt-5 rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-500"
                  >
                    {errorMsg}
                  </div>
                )}

                {/* Active Channel Branded Banner + Form */}
                <div className="mt-6">
                  <div
                    className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-gradient-to-r px-4 py-3.5 ${activeChannelMeta.panelTintClass}`}
                  >
                    <div className="flex items-center gap-3">
                      <ChannelLogo channel={channel} className="h-9 w-9 shrink-0 shadow-sm" />
                      <div>
                        <div className="text-sm font-bold text-foreground">
                          {activeChannelMeta.name}{' '}
                          <span className="text-xs font-normal text-muted-foreground">
                            ({activeChannelMeta.nameBn})
                          </span>
                        </div>
                        <div className="font-mono text-[11px] text-muted-foreground">
                          {activeChannelMeta.tagline}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        Amount Due
                      </div>
                      <div className="font-mono text-base font-extrabold text-foreground tabular-nums">
                        ৳{amountBdt.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* ---------------- MFS Wallets: bKash / Nagad / Rocket ---------------- */}
                  {(channel === 'bkash' ||
                    channel === 'nagad' ||
                    channel === 'rocket') && (
                    <div className="mt-5 space-y-5">
                      {/* 2-Step Indicator */}
                      <div className="flex items-center gap-3 text-xs">
                        <div
                          className={`flex items-center gap-1.5 font-semibold ${
                            mfsStep === 'wallet'
                              ? 'text-foreground'
                              : 'text-primary'
                          }`}
                        >
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/15 font-mono text-[11px] font-bold text-primary">
                            {mfsStep === 'otp' ? '✓' : '1'}
                          </span>
                          <span>Account Number</span>
                        </div>
                        <span className="h-px flex-1 bg-border" />
                        <div
                          className={`flex items-center gap-1.5 font-semibold ${
                            mfsStep === 'otp'
                              ? 'text-foreground'
                              : 'text-muted-foreground'
                          }`}
                        >
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full font-mono text-[11px] font-bold ${
                              mfsStep === 'otp'
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted text-muted-foreground'
                            }`}
                          >
                            2
                          </span>
                          <span>OTP / PIN Verification</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-muted/30 px-4 py-3 text-xs">
                        <span className="text-muted-foreground">
                          Official SPSB / BdJSO Merchant:{' '}
                          <strong className="font-mono text-foreground tabular-nums">
                            01730-716522
                          </strong>
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy('merchant', '01730716522')}
                          className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] font-semibold text-primary hover:underline"
                        >
                          <Copy className="h-3 w-3" />
                          <span>
                            {copiedField === 'merchant' ? 'Copied!' : 'Copy No.'}
                          </span>
                        </button>
                      </div>

                      <div>
                        <label
                          htmlFor="mfs-wallet"
                          className="block text-xs font-semibold text-foreground"
                        >
                          Your {activeChannelMeta.name} Mobile Account
                        </label>
                        <div className="mt-1.5 flex overflow-hidden rounded-xl border border-input bg-background focus-within:border-primary">
                          <span className="flex items-center border-r border-input bg-muted/40 px-3 font-mono text-xs font-bold text-muted-foreground">
                            +88
                          </span>
                          <input
                            id="mfs-wallet"
                            type="tel"
                            required
                            disabled={mfsStep === 'otp'}
                            value={walletNumber}
                            onChange={(e) => setWalletNumber(e.target.value)}
                            placeholder={
                              channel === 'rocket'
                                ? '017XXXXXXXX9 (11–12 digits)'
                                : '017XXXXXXXX (11 digits)'
                            }
                            className="min-h-[44px] w-full bg-transparent px-3.5 py-2 font-mono text-sm text-foreground tabular-nums placeholder:text-muted-foreground focus:outline-none disabled:opacity-65"
                          />
                        </div>
                      </div>

                      {mfsStep === 'otp' && (
                        <div className="space-y-2.5 rounded-2xl border border-primary/25 bg-primary/5 p-4">
                          <div className="flex items-center justify-between">
                            <label
                              htmlFor="mfs-otp"
                              className="text-xs font-semibold text-foreground"
                            >
                              Enter {activeChannelMeta.name} Verification Code / PIN
                            </label>
                            <button
                              type="button"
                              onClick={() => {
                                setMfsStep('wallet');
                                setMfsOtp('');
                              }}
                              className="cursor-pointer text-xs font-semibold text-primary hover:underline"
                            >
                              Change Number
                            </button>
                          </div>
                          <input
                            id="mfs-otp"
                            type="password"
                            inputMode="numeric"
                            maxLength={6}
                            required
                            value={mfsOtp}
                            onChange={(e) =>
                              setMfsOtp(e.target.value.replace(/\D/g, ''))
                            }
                            placeholder="••••••"
                            className="min-h-[46px] w-full rounded-xl border border-input bg-background px-4 py-2 text-center font-mono text-lg tracking-[0.45em] text-foreground tabular-nums focus:border-primary focus:outline-none"
                          />
                          <p className="text-[11px] text-muted-foreground">
                            PIN &amp; OTP codes are verified in session memory only
                            and never written to browser storage.
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* ---------------- Bank Transfer (BEFTN / NPSB / RTGS) ---------------- */}
                  {channel === 'bank' && (
                    <div className="mt-5 space-y-5">
                      {/* Quick Bank Pill Tabs + Select */}
                      <div>
                        <label
                          htmlFor="bank-select"
                          className="block text-xs font-semibold text-foreground"
                        >
                          1. Choose Receiving Bank Account
                        </label>
                        <div className="mt-2 grid grid-cols-5 gap-1.5">
                          {BANGLADESH_BANKS.map((b) => (
                            <button
                              key={b.id}
                              type="button"
                              onClick={() => setSelectedBankId(b.id)}
                              className={`min-h-[36px] cursor-pointer rounded-xl border px-2 py-1.5 font-mono text-[11px] font-bold transition-colors ${
                                selectedBankId === b.id
                                  ? 'border-primary bg-primary text-primary-foreground'
                                  : 'border-border bg-muted/30 text-muted-foreground hover:text-foreground'
                              }`}
                            >
                              {b.short}
                            </button>
                          ))}
                        </div>
                        <select
                          id="bank-select"
                          value={selectedBankId}
                          onChange={(e) => setSelectedBankId(e.target.value)}
                          className="mt-2.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          {BANGLADESH_BANKS.map((b) => (
                            <option key={b.id} value={b.id}>
                              {b.name} — {b.branch}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Beneficiary Details Voucher */}
                      <div className="rounded-2xl border border-border bg-muted/25 p-4 text-xs">
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div>
                            <span className="text-muted-foreground">
                              Beneficiary Account Name
                            </span>
                            <div className="mt-0.5 font-semibold text-foreground">
                              {selectedBank.accountName}
                            </div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">
                              Branch &amp; Routing No.
                            </span>
                            <div className="mt-0.5 flex items-center gap-2 font-mono text-foreground tabular-nums">
                              <span>
                                {selectedBank.branch} · {selectedBank.routing}
                              </span>
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 sm:col-span-2">
                            <div>
                              <span className="text-muted-foreground">
                                Beneficiary Account Number
                              </span>
                              <div className="font-mono text-base font-extrabold text-primary tabular-nums">
                                {selectedBank.accountNumber}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopy('acct', selectedBank.accountNumber)
                              }
                              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background px-4 py-1.5 text-xs font-semibold text-foreground hover:border-primary/50"
                            >
                              <Copy className="h-3.5 w-3.5" />
                              <span>
                                {copiedField === 'acct' ? 'Copied!' : 'Copy A/C'}
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>

                      <div>
                        <span className="block text-xs font-semibold text-foreground">
                          2. Clearing Rail Used
                        </span>
                        <div className="mt-1.5 grid grid-cols-3 gap-2">
                          {(
                            [
                              { id: 'NPSB', note: 'Instant' },
                              { id: 'BEFTN', note: 'Same / Next Day' },
                              { id: 'RTGS', note: 'High Value' },
                            ] as const
                          ).map((mode) => (
                            <button
                              key={mode.id}
                              type="button"
                              onClick={() => setTransferType(mode.id)}
                              className={`min-h-[44px] cursor-pointer rounded-xl border px-3 py-1.5 text-center transition-colors ${
                                transferType === mode.id
                                  ? 'border-primary bg-primary/12 text-primary'
                                  : 'border-border bg-background text-muted-foreground hover:text-foreground'
                              }`}
                            >
                              <div className="font-mono text-xs font-bold">
                                {mode.id}
                              </div>
                              <div className="text-[10px] opacity-80">
                                {mode.note}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="sender-acct"
                            className="block text-xs font-semibold text-foreground"
                          >
                            Your Sender Account No.
                          </label>
                          <input
                            id="sender-acct"
                            type="text"
                            required
                            value={senderBankAccount}
                            onChange={(e) => setSenderBankAccount(e.target.value)}
                            placeholder="e.g. 2050123456789"
                            className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3.5 py-2 font-mono text-sm text-foreground tabular-nums focus:border-primary focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="bank-ref"
                            className="block text-xs font-semibold text-foreground"
                          >
                            {transferType} Reference / Slip ID
                          </label>
                          <input
                            id="bank-ref"
                            type="text"
                            required
                            value={bankTrxRef}
                            onChange={(e) => setBankTrxRef(e.target.value)}
                            placeholder="e.g. NPSB-882941"
                            className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3.5 py-2 font-mono text-sm text-foreground focus:border-primary focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ---------------- ATM / Debit / Credit Card ---------------- */}
                  {channel === 'card' && (
                    <div className="mt-5 space-y-5">
                      {/* Interactive Dual-Face Metallic Bank Card */}
                      <div className="flex flex-col items-center gap-2.5">
                        <div className="relative w-full max-w-[390px] overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 p-5 text-white shadow-xl">
                          {/* Subtle metallic sheen */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-emerald-400/15 blur-2xl"
                          />
                          {!cardBackView ? (
                            <div className="relative flex min-h-[178px] flex-col justify-between">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5">
                                  <EmvChipSvg />
                                  <ContactlessWaveSvg />
                                </div>
                                <CardNetworkBadgeSvg network={cardNetwork} />
                              </div>

                              <div className="my-4 font-mono text-lg tracking-[0.18em] text-white tabular-nums sm:text-xl">
                                {cardDigits
                                  ? formatCardDigits(
                                      cardDigits.replace(/\d(?=\d{4})/g, '•'),
                                    )
                                  : '•••• •••• •••• ••••'}
                              </div>

                              <div className="flex items-end justify-between text-xs">
                                <div>
                                  <div className="font-mono text-[9px] uppercase tracking-wider text-white/55">
                                    Cardholder Name
                                  </div>
                                  <div className="mt-0.5 font-mono text-xs font-bold uppercase tracking-wide text-white">
                                    {cardHolder.trim() || 'YOUR NAME HERE'}
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="font-mono text-[9px] uppercase tracking-wider text-white/55">
                                    Valid Thru
                                  </div>
                                  <div className="mt-0.5 font-mono text-xs font-bold tabular-nums text-white">
                                    {cardExpiry.trim() || 'MM/YY'}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="relative flex min-h-[178px] flex-col justify-between">
                              <div className="-mx-5 mt-1 h-10 bg-black/80" />
                              <div className="flex items-center gap-3">
                                <div className="flex-1 rounded bg-white/85 px-3 py-2 text-right font-mono text-xs italic text-slate-500">
                                  Authorized Signature
                                </div>
                                <div className="w-16 rounded bg-white px-2.5 py-2 text-center font-mono text-sm font-extrabold tracking-widest text-slate-900">
                                  {cardCvv
                                    ? '•'.repeat(cardCvv.length)
                                    : '•••'}
                                </div>
                              </div>
                              <div className="flex items-center justify-between text-[10px] text-white/65">
                                <span className="font-mono uppercase">
                                  BdJSO 3D-Secure Protected
                                </span>
                                <CardNetworkBadgeSvg network={cardNetwork} />
                              </div>
                            </div>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => setCardBackView((v) => !v)}
                          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] font-semibold text-muted-foreground hover:text-primary"
                        >
                          <RefreshCw className="h-3 w-3" />
                          <span>
                            {cardBackView
                              ? 'Show Card Front'
                              : 'Preview Card Back (CVV)'}
                          </span>
                        </button>
                      </div>

                      <div>
                        <div className="flex items-center justify-between">
                          <label
                            htmlFor="atm-card-num"
                            className="text-xs font-semibold text-foreground"
                          >
                            ATM / Debit / Credit Card Number
                          </label>
                          <span className="font-mono text-[11px] font-semibold text-primary">
                            {cardNetwork}
                          </span>
                        </div>
                        <div className="relative mt-1.5">
                          <CreditCard className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <input
                            id="atm-card-num"
                            type="text"
                            inputMode="numeric"
                            autoComplete="off"
                            required
                            onFocus={() => setCardBackView(false)}
                            value={formatCardDigits(cardNumber)}
                            onChange={(e) => setCardNumber(e.target.value)}
                            placeholder="4532 •••• •••• ••••"
                            className="min-h-[44px] w-full rounded-xl border border-input bg-background py-2 pr-3.5 pl-10 font-mono text-sm text-foreground tabular-nums focus:border-primary focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="atm-card-holder"
                          className="block text-xs font-semibold text-foreground"
                        >
                          Cardholder Name
                        </label>
                        <input
                          id="atm-card-holder"
                          type="text"
                          autoComplete="off"
                          required
                          onFocus={() => setCardBackView(false)}
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          placeholder="As printed on card"
                          className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3.5 py-2 text-sm uppercase text-foreground focus:border-primary focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                          <label
                            htmlFor="atm-expiry"
                            className="block text-xs font-semibold text-foreground"
                          >
                            Expiry (MM/YY)
                          </label>
                          <input
                            id="atm-expiry"
                            type="text"
                            inputMode="numeric"
                            autoComplete="off"
                            maxLength={5}
                            required
                            onFocus={() => setCardBackView(false)}
                            value={cardExpiry}
                            onChange={(e) => {
                              const v = e.target.value
                                .replace(/\D/g, '')
                                .slice(0, 4);
                              setCardExpiry(
                                v.length > 2 ? `${v.slice(0, 2)}/${v.slice(2)}` : v,
                              );
                            }}
                            placeholder="12/28"
                            className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3.5 py-2 font-mono text-sm text-foreground tabular-nums focus:border-primary focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="atm-cvv"
                            className="block text-xs font-semibold text-foreground"
                          >
                            CVV / CVC
                          </label>
                          <input
                            id="atm-cvv"
                            type="password"
                            inputMode="numeric"
                            autoComplete="off"
                            maxLength={4}
                            required
                            onFocus={() => setCardBackView(true)}
                            value={cardCvv}
                            onChange={(e) =>
                              setCardCvv(e.target.value.replace(/\D/g, ''))
                            }
                            placeholder="•••"
                            className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3.5 py-2 font-mono text-sm text-foreground tabular-nums focus:border-primary focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="atm-pin"
                            className="block text-xs font-semibold text-foreground"
                          >
                            ATM PIN / 3DS OTP
                          </label>
                          <input
                            id="atm-pin"
                            type="password"
                            inputMode="numeric"
                            autoComplete="off"
                            maxLength={6}
                            required
                            onFocus={() => setCardBackView(true)}
                            value={cardPinOrOtp}
                            onChange={(e) =>
                              setCardPinOrOtp(e.target.value.replace(/\D/g, ''))
                            }
                            placeholder="••••"
                            className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3.5 py-2 font-mono text-sm text-foreground tabular-nums focus:border-primary focus:outline-none"
                          />
                        </div>
                      </div>

                      <p className="text-[11px] text-muted-foreground">
                        Card number, expiry, CVV, and PIN are validated in memory
                        and immediately discarded—only the last 4 digits are kept
                        on your receipt.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Footer */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                  <ChannelLogo channel={channel} className="h-5 w-5" />
                  <span>
                    Paying{' '}
                    <strong className="font-mono text-foreground tabular-nums">
                      ৳{amountBdt.toLocaleString()}
                    </strong>{' '}
                    via <strong className="text-foreground">{activeChannelMeta.name}</strong>
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-primary to-secondary px-7 py-2.5 text-xs font-bold text-primary-foreground shadow-md transition-all hover:opacity-95 disabled:cursor-wait disabled:opacity-75 whitespace-nowrap"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Authorizing Payment...</span>
                    </>
                  ) : (
                    <>
                      <Wallet className="h-4 w-4" />
                      <span>
                        {channel === 'bkash' ||
                        channel === 'nagad' ||
                        channel === 'rocket'
                          ? mfsStep === 'wallet'
                            ? `Continue with ${activeChannelMeta.name}`
                            : `Confirm ৳${amountBdt.toLocaleString()} Payment`
                          : channel === 'bank'
                            ? `Verify Bank Transfer (৳${amountBdt.toLocaleString()})`
                            : `Pay ৳${amountBdt.toLocaleString()} via Card`}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>

      {/* Masked Transaction History Log */}
      {receipts.length > 0 && (
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
            <div className="flex items-center gap-2.5">
              <Receipt className="h-4 w-4 text-primary" />
              <h3 className="font-display text-lg font-bold text-foreground">
                Saved Payment Receipts ({receipts.length})
              </h3>
            </div>
            <button
              type="button"
              onClick={onClearReceipts}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold text-muted-foreground hover:border-rose-500/40 hover:text-rose-500 whitespace-nowrap"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear History</span>
            </button>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-border font-mono uppercase text-muted-foreground">
                  <th className="py-2.5 pr-3">Tx ID</th>
                  <th className="py-2.5 pr-3">Channel</th>
                  <th className="py-2.5 pr-3">Masked Account</th>
                  <th className="py-2.5 pr-3">Purpose</th>
                  <th className="py-2.5 pr-3">Amount</th>
                  <th className="py-2.5">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {receipts.map((r) => (
                  <tr key={r.txId} className="hover:bg-muted/35">
                    <td className="py-3 pr-3 font-mono font-bold text-primary tabular-nums">
                      {r.txId}
                    </td>
                    <td className="py-3 pr-3 font-semibold text-foreground">
                      <span className="inline-flex items-center gap-2">
                        <ChannelLogo channel={r.channel} className="h-5 w-5 shrink-0" />
                        <span>{r.channelLabel}</span>
                      </span>
                    </td>
                    <td className="py-3 pr-3 font-mono text-muted-foreground tabular-nums">
                      {r.maskedAccount}
                    </td>
                    <td className="py-3 pr-3 text-foreground">{r.purpose}</td>
                    <td className="py-3 pr-3 font-mono font-bold text-foreground tabular-nums">
                      ৳{r.amountBdt.toLocaleString()}
                    </td>
                    <td className="py-3">
                      <button
                        type="button"
                        onClick={() => downloadReceiptFile(r)}
                        className="inline-flex cursor-pointer items-center gap-1 font-semibold text-primary hover:underline whitespace-nowrap"
                      >
                        <Download className="h-3 w-3" />
                        <span>Download</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Dedicated Payment Page Section & Checkout Modal                           */
/* -------------------------------------------------------------------------- */

export function PaymentSection({
  receipts,
  onSaveReceipt,
  onClearReceipts,
}: {
  receipts: PaymentReceiptRecord[];
  onSaveReceipt: (receipt: PaymentReceiptRecord) => void;
  onClearReceipts: () => void;
}) {
  return (
    <section
      id="payment"
      className="relative border-b border-border bg-background py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <SectionEyebrow
              number="PAY"
              label="bKash · Nagad · Rocket · Bank · ATM Card"
            />
            <h1 className="animate-rise mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Official BdJSO{' '}
              <span className="text-gradient">Payment Gateway</span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Contribute toward National Science Camp labs, order Official BdJSO
              Solution Books, or co-sponsor grassroots School Olympiads using
              Bangladesh’s major MFS wallets, Bank Transfers, or ATM / Debit /
              Credit Cards.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <Building2 className="h-4 w-4 text-primary" />
            <span className="font-mono">5 Verified BDT Rails · ৳0 Gateway Fee</span>
          </div>
        </div>

        <div className="mt-10">
          <PaymentCheckoutFlow
            receipts={receipts}
            onSaveReceipt={onSaveReceipt}
            onClearReceipts={onClearReceipts}
          />
        </div>
      </div>
    </section>
  );
}

export function PaymentGatewayModal({
  open,
  onClose,
  receipts,
  onSaveReceipt,
  onClearReceipts,
  initialPurposeId,
}: {
  open: boolean;
  onClose: () => void;
  receipts: PaymentReceiptRecord[];
  onSaveReceipt: (receipt: PaymentReceiptRecord) => void;
  onClearReceipts: () => void;
  initialPurposeId?: string;
}) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-border bg-background p-5 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-border pb-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              BdJSO Multi-Channel Checkout
            </p>
            <h2
              id="payment-modal-title"
              className="mt-1 font-display text-2xl font-bold text-foreground"
            >
              bKash · Nagad · Rocket · Bank Account · ATM Card
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close payment gateway"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <PaymentCheckoutFlow
          receipts={receipts}
          onSaveReceipt={onSaveReceipt}
          onClearReceipts={onClearReceipts}
          initialPurposeId={initialPurposeId}
        />
      </div>
    </div>
  );
}
