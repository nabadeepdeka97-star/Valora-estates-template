import { useMemo } from 'react';
import { MessageCircle } from 'lucide-react';
import { formatCompactINR, formatINR, buildWhatsAppUrl } from '../data/estates';

interface EmiCalculatorProps {
  priceCr: number;
  setPriceCr: (value: number) => void;
  downPaymentPct: number;
  setDownPaymentPct: (value: number) => void;
  interestRate: number;
  setInterestRate: (value: number) => void;
  tenureYears: number;
  setTenureYears: (value: number) => void;
}

function getSliderBackground(value: number, min: number, max: number): string {
  const pct = ((value - min) / (max - min)) * 100;
  return `linear-gradient(to right, #B89B5E ${pct}%, rgba(160, 154, 142, 0.35) ${pct}%)`;
}

export default function EmiCalculator({
  priceCr,
  setPriceCr,
  downPaymentPct,
  setDownPaymentPct,
  interestRate,
  setInterestRate,
  tenureYears,
  setTenureYears,
}: EmiCalculatorProps) {
  const calc = useMemo(() => {
    const propertyValue = priceCr * 1e7;
    const downPayment = (propertyValue * downPaymentPct) / 100;
    const loanPrincipal = propertyValue - downPayment;

    const monthlyRate = interestRate / 12 / 100;
    const totalMonths = tenureYears * 12;

    let monthlyEmi = 0;
    if (monthlyRate > 0) {
      const factor = Math.pow(1 + monthlyRate, totalMonths);
      monthlyEmi = (loanPrincipal * monthlyRate * factor) / (factor - 1);
    } else {
      monthlyEmi = loanPrincipal / totalMonths;
    }

    const totalPayable = monthlyEmi * totalMonths;
    const totalInterest = totalPayable - loanPrincipal;
    const principalSharePct = (loanPrincipal / totalPayable) * 100;
    const interestSharePct = 100 - principalSharePct;

    return {
      propertyValue,
      downPayment,
      loanPrincipal,
      monthlyEmi,
      totalInterest,
      totalPayable,
      principalSharePct,
      interestSharePct,
    };
  }, [priceCr, downPaymentPct, interestRate, tenureYears]);

  const financeUrl = buildWhatsAppUrl(
    `Hello Valora Estates Private Banking Desk, I ran an estimate for a ₹${priceCr.toFixed(
      1
    )} Cr villa with ${downPaymentPct}% down payment (${formatCompactINR(
      calc.downPayment
    )}), ${interestRate.toFixed(2)}% interest over ${tenureYears} years. Estimated EMI: ${formatINR(
      Math.round(calc.monthlyEmi)
    )}/month. Please connect me with your preferred banking partners.`
  );

  return (
    <section
      id="emi-calculator"
      className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10"
    >
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9E8248] dark:text-[#C8AD72]">
          03. Financial Planning
        </p>
        <h2
          className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#1A1A1A] dark:text-[#F5F3EE]"
          style={{ textWrap: 'balance' }}
        >
          Home Loan EMI &amp; Down Payment Calculator
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#5A5751] dark:text-[#A3A098]">
          Model structured coastal residence financing across private banking interest bands in real time.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Real-Time Sliders */}
        <div className="lg:col-span-7 border border-[#E5E1D8] dark:border-[#24272E] bg-[#FFFFFF] dark:bg-[#14161B] p-6 sm:p-9 space-y-8">
          {/* Property Price */}
          <div>
            <div className="flex items-baseline justify-between gap-4 mb-3">
              <label
                htmlFor="slider-price"
                className="text-sm font-medium text-[#1A1A1A] dark:text-[#F5F3EE]"
              >
                Property Price
              </label>
              <span className="font-display text-2xl font-semibold text-[#1A1A1A] dark:text-[#F5F3EE] tabular-nums">
                ₹{priceCr.toFixed(1)} Cr
              </span>
            </div>
            <input
              id="slider-price"
              type="range"
              min={4}
              max={25}
              step={0.5}
              value={priceCr}
              onChange={(e) => setPriceCr(Number(e.target.value))}
              className="valora-slider"
              style={{ background: getSliderBackground(priceCr, 4, 25) }}
            />
            <div className="mt-2 flex justify-between text-xs text-[#6A655C] dark:text-[#9D988E] tabular-nums">
              <span>₹4 Cr</span>
              <span>₹15 Cr</span>
              <span>₹25 Cr</span>
            </div>
          </div>

          {/* Down Payment */}
          <div>
            <div className="flex items-baseline justify-between gap-4 mb-3">
              <label
                htmlFor="slider-dp"
                className="text-sm font-medium text-[#1A1A1A] dark:text-[#F5F3EE]"
              >
                Down Payment
              </label>
              <span className="text-right tabular-nums">
                <strong className="font-display text-2xl font-semibold text-[#1A1A1A] dark:text-[#F5F3EE]">
                  {downPaymentPct}%
                </strong>
                <span className="ml-2 text-xs text-[#6A655C] dark:text-[#9D988E]">
                  ({formatCompactINR(calc.downPayment)})
                </span>
              </span>
            </div>
            <input
              id="slider-dp"
              type="range"
              min={20}
              max={50}
              step={1}
              value={downPaymentPct}
              onChange={(e) => setDownPaymentPct(Number(e.target.value))}
              className="valora-slider"
              style={{ background: getSliderBackground(downPaymentPct, 20, 50) }}
            />
            <div className="mt-2 flex justify-between text-xs text-[#6A655C] dark:text-[#9D988E] tabular-nums">
              <span>20%</span>
              <span>35%</span>
              <span>50%</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex items-baseline justify-between gap-4 mb-3">
              <label
                htmlFor="slider-rate"
                className="text-sm font-medium text-[#1A1A1A] dark:text-[#F5F3EE]"
              >
                Annual Interest Rate
              </label>
              <span className="font-display text-2xl font-semibold text-[#1A1A1A] dark:text-[#F5F3EE] tabular-nums">
                {interestRate.toFixed(2)}%
              </span>
            </div>
            <input
              id="slider-rate"
              type="range"
              min={7.5}
              max={10.5}
              step={0.05}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="valora-slider"
              style={{ background: getSliderBackground(interestRate, 7.5, 10.5) }}
            />
            <div className="mt-2 flex justify-between text-xs text-[#6A655C] dark:text-[#9D988E] tabular-nums">
              <span>7.50%</span>
              <span>9.00%</span>
              <span>10.50%</span>
            </div>
          </div>

          {/* Tenure */}
          <div>
            <div className="flex items-baseline justify-between gap-4 mb-3">
              <label
                htmlFor="slider-tenure"
                className="text-sm font-medium text-[#1A1A1A] dark:text-[#F5F3EE]"
              >
                Loan Tenure
              </label>
              <span className="font-display text-2xl font-semibold text-[#1A1A1A] dark:text-[#F5F3EE] tabular-nums">
                {tenureYears} Years
              </span>
            </div>
            <input
              id="slider-tenure"
              type="range"
              min={10}
              max={25}
              step={1}
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="valora-slider"
              style={{ background: getSliderBackground(tenureYears, 10, 25) }}
            />
            <div className="mt-2 flex justify-between text-xs text-[#6A655C] dark:text-[#9D988E] tabular-nums">
              <span>10 Years</span>
              <span>18 Years</span>
              <span>25 Years</span>
            </div>
          </div>
        </div>

        {/* Right: Live Summary & Breakdown */}
        <div className="lg:col-span-5 flex flex-col justify-between border border-[#E5E1D8] dark:border-[#24272E] bg-[#1A1A1A] dark:bg-[#161920] p-6 sm:p-9 text-[#FAF9F6]">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#E4CFA1]">
              Estimated Monthly Payment
            </p>
            <p className="mt-2 font-display text-4xl sm:text-5xl font-medium tabular-nums text-[#FAF9F6]">
              {formatINR(Math.round(calc.monthlyEmi))}
              <span className="ml-1.5 font-sans text-sm font-normal text-[#B8B3A7]">/ mo</span>
            </p>

            {/* Visual Loan Breakdown Bar */}
            <div className="mt-8">
              <div className="flex h-3 w-full overflow-hidden bg-[#2E3138]">
                <div
                  className="bg-[#B89B5E] transition-all duration-200"
                  style={{ width: `${calc.principalSharePct}%` }}
                  aria-label={`Principal share ${calc.principalSharePct.toFixed(0)}%`}
                />
                <div
                  className="bg-[#565B66] transition-all duration-200"
                  style={{ width: `${calc.interestSharePct}%` }}
                  aria-label={`Interest share ${calc.interestSharePct.toFixed(0)}%`}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-[#CFCAC0] tabular-nums">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 bg-[#B89B5E]" />
                  Principal ({calc.principalSharePct.toFixed(0)}%)
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 bg-[#565B66]" />
                  Total Interest ({calc.interestSharePct.toFixed(0)}%)
                </span>
              </div>
            </div>

            {/* Detailed Breakdown Rows */}
            <dl className="mt-8 divide-y divide-[#FAF9F6]/12 border-t border-[#FAF9F6]/12 text-sm">
              <div className="flex items-center justify-between py-3.5">
                <dt className="text-[#C7C2B7]">Down Payment ({downPaymentPct}%)</dt>
                <dd className="font-semibold tabular-nums">{formatCompactINR(calc.downPayment)}</dd>
              </div>
              <div className="flex items-center justify-between py-3.5">
                <dt className="text-[#C7C2B7]">Loan Principal</dt>
                <dd className="font-semibold tabular-nums">{formatCompactINR(calc.loanPrincipal)}</dd>
              </div>
              <div className="flex items-center justify-between py-3.5">
                <dt className="text-[#C7C2B7]">Total Interest Payable</dt>
                <dd className="font-semibold text-[#E4CFA1] tabular-nums">
                  {formatCompactINR(calc.totalInterest)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3.5">
                <dt className="text-[#C7C2B7]">Total Amount Payable</dt>
                <dd className="font-semibold tabular-nums">{formatCompactINR(calc.totalPayable)}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-8">
            <a
              href={financeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 bg-[#B89B5E] hover:bg-[#C8AD72] text-[#0D0E11] py-3.5 px-5 text-xs font-semibold tracking-wide transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Request Private Banking Quote
            </a>
            <p className="mt-3 text-center text-[11px] leading-relaxed text-[#A39E93]">
              Indicative illustration. Final terms subject to credit underwriting by participating banks.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
