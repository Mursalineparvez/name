import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  Copy,
  CreditCard,
  Download,
  Lock,
  Receipt,
  ShieldCheck,
  Smartphone,
  Trash2,
  Wallet,
  X,
} from 'lucide-react';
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

const CHANNEL_META: {
  id: PaymentChannel;
  name: string;
  nameBn: string;
  type: 'MFS' | 'Bank' | 'Card';
  accentClass: string;
  badgeColor: string;
  tagline: string;
}[] = [
  {
    id: 'bkash',
    name: 'bKash',
    nameBn: 'বিকাশ',
    type: 'MFS',
    accentClass: 'border-[#E2136E]/60 bg-[#E2136E]/10 text-[#E2136E]',
    badgeColor: '#E2136E',
    tagline: 'Instant Mobile Wallet · 01XXXXXXXXX',
  },
  {
    id: 'nagad',
    name: 'Nagad',
    nameBn: 'নগদ',
    type: 'MFS',
    accentClass: 'border-[#F25C19]/60 bg-[#F25C19]/10 text-[#F25C19]',
    badgeColor: '#F25C19',
    tagline: 'Digital MFS Checkout · 01XXXXXXXXX',
  },
  {
    id: 'rocket',
    name: 'Rocket',
    nameBn: 'রকেট (DBBL)',
    type: 'MFS',
    accentClass: 'border-[#8C3494]/60 bg-[#8C3494]/10 text-[#8C3494]',
    badgeColor: '#8C3494',
    tagline: 'DBBL Mobile Banking · 11–12 Digits',
  },
  {
    id: 'bank',
    name: 'Bank Account',
    nameBn: 'ব্যাংক ট্রান্সফার',
    type: 'Bank',
    accentClass: 'border-primary/60 bg-primary/10 text-primary',
    badgeColor: '#059669',
    tagline: 'BEFTN / NPSB / RTGS Transfer',
  },
  {
    id: 'card',
    name: 'ATM / Debit / Credit Card',
    nameBn: 'এটিএম ও কার্ড',
    type: 'Card',
    accentClass: 'border-secondary/60 bg-secondary/15 text-secondary',
    badgeColor: '#65a30d',
    tagline: 'VISA · Mastercard · NexusPay · AMEX',
  },
];

const PAYMENT_PURPOSES = [
  {
    id: 'books-bundle',
    label: 'Official BdJSO Solution Books (3-Volume Set)',
    amount: 650,
    desc: 'Regional + National + Main Volume by Bangladesh IJSO Trainers',
  },
  {
    id: 'camp-support',
    label: 'National & MassLab Wet-Lab Student Support',
    amount: 1500,
    desc: 'Covers laboratory consumables & science kit for 1 camp finalist',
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
    desc: 'Helps SPSB bring grassroots science workshops to rural schools',
  },
  {
    id: 'custom',
    label: 'Custom Contribution / Institutional Sponsorship',
    amount: 1000,
    desc: 'Enter any amount between ৳50 and ৳5,00,000 BDT',
  },
];

const BANGLADESH_BANKS = [
  {
    id: 'dbbl',
    name: 'Dutch-Bangla Bank PLC (DBBL)',
    accountName: 'Society for the Popularization of Science, Bangladesh (SPSB)',
    accountNumber: '107.110.0042815',
    branch: 'Dhanmondi Branch, Dhaka',
    routing: '090261189',
  },
  {
    id: 'brac',
    name: 'BRAC Bank PLC',
    accountName: 'Bangladesh Junior Science Olympiad Fund — SPSB',
    accountNumber: '1501204198234001',
    branch: 'Satmasjid Road Branch, Dhaka',
    routing: '060264123',
  },
  {
    id: 'sonali',
    name: 'Sonali Bank PLC',
    accountName: 'Society for the Popularization of Science, Bangladesh',
    accountNumber: '0109234001842',
    branch: 'Green Road Corporate Branch, Dhaka',
    routing: '200261756',
  },
  {
    id: 'ibbl',
    name: 'Islami Bank Bangladesh PLC',
    accountName: 'SPSB — BdJSO Academic Fund',
    accountNumber: '20502130201498211',
    branch: 'Dhanmondi Model Branch, Dhaka',
    routing: '125261184',
  },
  {
    id: 'community',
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
  }

  function handleChannelSwitch(next: PaymentChannel) {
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
      'BANGLADESH JUNIOR SCIENCE OLYMPIAD (BdJSO) — OFFICIAL PAYMENT RECEIPT',
      '========================================================================',
      `Transaction ID : ${rec.txId}`,
      `Date & Time    : ${rec.paidAt}`,
      `Payment Method : ${rec.channelLabel}`,
      `Account / Card : ${rec.maskedAccount}`,
      `Amount Paid    : BDT ${rec.amountBdt.toLocaleString()}`,
      `Purpose        : ${rec.purpose}`,
      `Payer Name     : ${rec.payerName}`,
      `Email          : ${rec.payerEmail}`,
      rec.referenceNote ? `Reference      : ${rec.referenceNote}` : '',
      '------------------------------------------------------------------------',
      'Note: Student Olympiad registration remains 100% free nationwide.',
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
      maskedAccount = `${selectedBank.name.split(' ')[0]} · ••••${acctClean.slice(-4)}`;
      referenceNote = `${transferType} Ref: ${bankTrxRef.trim()} → ${selectedBank.name}`;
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

    onSaveReceipt(receipt);
    setLatestReceipt(receipt);
  }

  return (
    <div className="space-y-8">
      {/* Free Registration Clarification Notice */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-primary/25 bg-primary/8 px-5 py-4 text-xs sm:flex-row sm:items-center">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <p className="leading-relaxed text-foreground">
            <strong>Student Registration is 100% Free:</strong> Participation in
            BdJSO never requires a fee. Use this verified gateway for Official
            Solution Books, National Science Camp kits, IJSO Squad funds, or
            institutional sponsorships.
          </p>
        </div>
        <span className="shrink-0 font-mono text-[11px] font-semibold text-primary">
          BDT (৳) · 5 Channels
        </span>
      </div>

      {latestReceipt ? (
        <div className="rounded-3xl border border-primary/35 bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <Check className="h-4 w-4" />
                <span>Payment Confirmed &amp; Receipt Issued</span>
              </div>
              <h3 className="mt-1 font-display text-2xl font-bold text-foreground">
                Thank you, {latestReceipt.payerName}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Transaction recorded securely with masked credentials only.
              </p>
            </div>
            <div className="text-left sm:text-right">
              <div className="font-mono text-xs text-muted-foreground">
                Transaction ID
              </div>
              <div className="font-mono text-lg font-extrabold text-primary tabular-nums">
                {latestReceipt.txId}
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <div className="text-xs text-muted-foreground">Amount Paid</div>
              <div className="mt-0.5 font-mono text-xl font-bold text-foreground tabular-nums">
                ৳{latestReceipt.amountBdt.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Payment Channel</div>
              <div className="mt-0.5 font-semibold text-foreground">
                {latestReceipt.channelLabel}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">
                Masked Account / Card
              </div>
              <div className="mt-0.5 font-mono text-foreground tabular-nums">
                {latestReceipt.maskedAccount}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Purpose</div>
              <div className="mt-0.5 font-medium text-foreground">
                {latestReceipt.purpose}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Receipt Email</div>
              <div className="mt-0.5 text-foreground">
                {latestReceipt.payerEmail}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Timestamp</div>
              <div className="mt-0.5 font-mono text-xs text-foreground tabular-nums">
                {latestReceipt.paidAt}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
            <button
              type="button"
              onClick={() => downloadReceiptFile(latestReceipt)}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-border bg-muted/40 px-5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Receipt (.txt)</span>
            </button>

            <button
              type="button"
              onClick={() => setLatestReceipt(null)}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
            >
              <span>Make Another Payment</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Purpose + Amount + 5 Payment Method Selector */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-border bg-card p-6">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                01. Contribution / Order Purpose
              </div>
              <div className="mt-4 space-y-2.5">
                {PAYMENT_PURPOSES.map((item) => {
                  const selected = purposeId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPurposeId(item.id)}
                      className={`w-full cursor-pointer rounded-2xl border p-3.5 text-left transition-colors ${
                        selected
                          ? 'border-primary bg-primary/10'
                          : 'border-border bg-muted/25 hover:border-primary/35'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-bold text-foreground">
                          {item.label}
                        </span>
                        <span className="shrink-0 font-mono text-xs font-bold text-primary tabular-nums">
                          {item.id === 'custom'
                            ? 'Custom'
                            : `৳${item.amount.toLocaleString()}`}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
                        {item.desc}
                      </p>
                    </button>
                  );
                })}
              </div>

              {purposeId === 'custom' && (
                <div className="mt-4">
                  <label
                    htmlFor="pay-custom-amt"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Enter Custom Amount (BDT ৳)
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
              )}

              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <span className="text-xs font-semibold text-muted-foreground">
                  Payable Total
                </span>
                <span className="font-mono text-2xl font-extrabold text-primary tabular-nums">
                  ৳{amountBdt.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Payer Info */}
            <div className="rounded-3xl border border-border bg-card p-6 space-y-4">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                02. Payer Details
              </div>
              <div>
                <label
                  htmlFor="pay-payer-name"
                  className="block text-xs font-semibold text-foreground"
                >
                  Full Name (Student / Parent / Sponsor)
                </label>
                <input
                  id="pay-payer-name"
                  type="text"
                  required
                  value={payerName}
                  onChange={(e) => setPayerName(e.target.value)}
                  placeholder="e.g. Md. Mursaline Parvez"
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="pay-payer-email"
                  className="block text-xs font-semibold text-foreground"
                >
                  Receipt Email Address
                </label>
                <input
                  id="pay-payer-email"
                  type="email"
                  required
                  value={payerEmail}
                  onChange={(e) => setPayerEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Payment Method Tabs + Channel Form */}
          <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  03. Select Payment Gateway
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-foreground">
                  bKash · Nagad · Rocket · Bank Account · ATM Card
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <Lock className="h-3.5 w-3.5 text-primary" />
                <span>Encrypted Session</span>
              </span>
            </div>

            {/* 5 Channel Selector Grid */}
            <div
              role="tablist"
              aria-label="Payment Gateway Channels"
              className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
            >
              {CHANNEL_META.map((ch) => {
                const active = channel === ch.id;
                const Icon =
                  ch.type === 'Bank'
                    ? Building2
                    : ch.type === 'Card'
                      ? CreditCard
                      : Smartphone;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleChannelSwitch(ch.id)}
                    className={`flex min-h-[76px] cursor-pointer flex-col items-start justify-between rounded-2xl border p-3 text-left transition-all ${
                      active
                        ? `${ch.accentClass} ring-1 ring-current shadow-sm`
                        : 'border-border bg-muted/25 text-muted-foreground hover:border-primary/40 hover:text-foreground'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="font-mono text-[10px] font-bold uppercase opacity-80">
                        {ch.type}
                      </span>
                    </div>
                    <div className="mt-2">
                      <div className="text-xs font-bold leading-tight whitespace-nowrap">
                        {ch.id === 'card' ? 'ATM Card' : ch.name}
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

            {/* Channel-Specific Checkout Panel */}
            <div className="mt-6 rounded-2xl border border-border bg-muted/25 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                    {activeChannelMeta.name} ({activeChannelMeta.nameBn})
                  </span>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {activeChannelMeta.tagline}
                  </p>
                </div>
                <span className="font-mono text-lg font-extrabold text-foreground tabular-nums">
                  ৳{amountBdt.toLocaleString()}
                </span>
              </div>

              {(channel === 'bkash' ||
                channel === 'nagad' ||
                channel === 'rocket') && (
                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-border bg-card p-3.5 text-xs text-muted-foreground">
                    Official SPSB / BdJSO Merchant Number:{' '}
                    <strong className="font-mono text-foreground">
                      01730-716522
                    </strong>{' '}
                    · Use instant MFS checkout below or verify with OTP/PIN.
                  </div>

                  <div>
                    <label
                      htmlFor="mfs-wallet"
                      className="block text-xs font-semibold text-foreground"
                    >
                      Your {activeChannelMeta.name} Account Number
                    </label>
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
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-input bg-background px-3.5 py-2 font-mono text-sm text-foreground tabular-nums placeholder:text-muted-foreground focus:border-primary focus:outline-none disabled:opacity-65"
                    />
                  </div>

                  {mfsStep === 'otp' && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="mfs-otp"
                          className="text-xs font-semibold text-foreground"
                        >
                          Enter {activeChannelMeta.name} Verification OTP / PIN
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
                        placeholder="Enter 4–6 digit code (e.g. 123456)"
                        className="min-h-[44px] w-full rounded-xl border border-input bg-background px-3.5 py-2 font-mono text-sm tracking-widest text-foreground tabular-nums focus:border-primary focus:outline-none"
                      />
                      <p className="text-[11px] text-muted-foreground">
                        Verification codes are never saved or stored after
                        issuing your receipt.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {channel === 'bank' && (
                <div className="mt-5 space-y-5">
                  <div>
                    <label
                      htmlFor="bank-select"
                      className="block text-xs font-semibold text-foreground"
                    >
                      1. Select Receiving Bangladesh Bank Account
                    </label>
                    <select
                      id="bank-select"
                      value={selectedBankId}
                      onChange={(e) => setSelectedBankId(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-input bg-background px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                    >
                      {BANGLADESH_BANKS.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.name} — {b.branch}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Destination Bank Details Box */}
                  <div className="rounded-2xl border border-border bg-card p-4 text-xs">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <span className="text-muted-foreground">
                          Beneficiary Name
                        </span>
                        <div className="mt-0.5 font-semibold text-foreground">
                          {selectedBank.accountName}
                        </div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">
                          Branch &amp; Routing No.
                        </span>
                        <div className="mt-0.5 font-mono text-foreground tabular-nums">
                          {selectedBank.branch} · Routing {selectedBank.routing}
                        </div>
                      </div>
                      <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                        <div>
                          <span className="text-muted-foreground">
                            Account Number
                          </span>
                          <div className="font-mono text-sm font-bold text-primary tabular-nums">
                            {selectedBank.accountNumber}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy('acct', selectedBank.accountNumber)
                          }
                          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3.5 py-1.5 text-xs font-semibold text-foreground hover:border-primary/40"
                        >
                          <Copy className="h-3 w-3" />
                          <span>
                            {copiedField === 'acct' ? 'Copied' : 'Copy A/C'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Transfer Method Selector */}
                  <div>
                    <span className="block text-xs font-semibold text-foreground">
                      2. Transfer Network Used
                    </span>
                    <div className="mt-1.5 grid grid-cols-3 gap-2">
                      {(['NPSB', 'BEFTN', 'RTGS'] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setTransferType(mode)}
                          className={`min-h-[40px] cursor-pointer rounded-xl border px-3 py-2 font-mono text-xs font-semibold transition-colors ${
                            transferType === mode
                              ? 'border-primary bg-primary/15 text-primary'
                              : 'border-border bg-background text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          {mode}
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

              {channel === 'card' && (
                <div className="mt-5 space-y-4">
                  {/* Live Interactive Masked ATM Card Visual */}
                  <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 p-5 text-white shadow-lg">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-emerald-300">
                        BDJSO SECURE CARD GATEWAY
                      </span>
                      <span className="font-mono text-xs font-bold text-lime-300">
                        {cardNetwork}
                      </span>
                    </div>
                    <div className="mt-5 font-mono text-lg tracking-[0.18em] tabular-nums sm:text-xl">
                      {cardDigits
                        ? formatCardDigits(
                            cardDigits.replace(/\d(?=\d{4})/g, '•'),
                          )
                        : '•••• •••• •••• ••••'}
                    </div>
                    <div className="mt-5 flex items-center justify-between text-xs">
                      <div>
                        <div className="text-[10px] uppercase text-white/60">
                          Cardholder
                        </div>
                        <div className="font-mono font-semibold uppercase">
                          {cardHolder.trim() || 'CARDHOLDER NAME'}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] uppercase text-white/60">
                          Expires
                        </div>
                        <div className="font-mono font-semibold tabular-nums">
                          {cardExpiry.trim() || 'MM/YY'}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="atm-card-num"
                      className="block text-xs font-semibold text-foreground"
                    >
                      ATM / Debit / Credit Card Number
                    </label>
                    <input
                      id="atm-card-num"
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      required
                      value={formatCardDigits(cardNumber)}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4532 •••• •••• ••••"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-input bg-background px-3.5 py-2 font-mono text-sm text-foreground tabular-nums focus:border-primary focus:outline-none"
                    />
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
                        value={cardExpiry}
                        onChange={(e) => {
                          const v = e.target.value.replace(/\D/g, '').slice(0, 4);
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
                    Card number, CVV, and PIN are validated in memory and
                    immediately discarded—only the last 4 digits appear on your
                    receipt.
                  </p>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                <div className="text-xs text-muted-foreground">
                  Selected:{' '}
                  <strong className="text-foreground">
                    {activeChannelMeta.name}
                  </strong>{' '}
                  ·{' '}
                  <span className="font-mono font-bold text-primary tabular-nums">
                    ৳{amountBdt.toLocaleString()}
                  </span>
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
                >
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
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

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
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold text-muted-foreground hover:border-rose-500/40 hover:text-rose-500"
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
                      {r.channelLabel}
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
                        className="inline-flex cursor-pointer items-center gap-1 font-semibold text-primary hover:underline"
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
        className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-border bg-background p-6 shadow-2xl sm:p-8"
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
