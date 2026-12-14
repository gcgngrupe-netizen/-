import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { UI_COPY } from '../data/translations';
import type { Language, MathVisualizerKind, WorkedStep } from '../types/talga';

interface MathVisualizerProps {
  kind: MathVisualizerKind;
  formulaLabel: string;
  workedSteps: WorkedStep[];
  language: Language;
}

const SVG_W = 560;
const SVG_H = 380;
const X_MIN = -6;
const X_MAX = 6;
const Y_MIN = -4.5;
const Y_MAX = 4.5;

function toSvgX(x: number): number {
  return ((x - X_MIN) / (X_MAX - X_MIN)) * SVG_W;
}

function toSvgY(y: number): number {
  return SVG_H - ((y - Y_MIN) / (Y_MAX - Y_MIN)) * SVG_H;
}

export function MathVisualizer({
  kind,
  formulaLabel,
  workedSteps,
  language,
}: MathVisualizerProps) {
  const t = UI_COPY[language];

  const [a, setA] = useState(1);
  const [b, setB] = useState(-1.5);
  const [c, setC] = useState(-1);

  const [amp, setAmp] = useState(1.8);
  const [omega, setOmega] = useState(1.5);
  const [phi, setPhi] = useState(0);

  const [x0, setX0] = useState(1.2);
  const [kCoeff, setKCoeff] = useState(1.5);

  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const resetParams = () => {
    setA(1);
    setB(-1.5);
    setC(-1);
    setAmp(1.8);
    setOmega(1.5);
    setPhi(0);
    setX0(1.2);
    setKCoeff(1.5);
    setActiveStepIndex(0);
  };

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    const steps = 160;
    for (let i = 0; i <= steps; i++) {
      const x = X_MIN + (i / steps) * (X_MAX - X_MIN);
      let y = 0;
      if (kind === 'quadratic') {
        y = a * x * x + b * x + c;
      } else if (kind === 'wave') {
        y = amp * Math.sin(omega * x + phi);
      } else {
        y = 0.25 * x * x * x - kCoeff * x;
      }
      const sx = toSvgX(x);
      const sy = toSvgY(Math.max(Y_MIN - 2, Math.min(Y_MAX + 2, y)));
      pts.push(`${i === 0 ? 'M' : 'L'}${sx.toFixed(1)},${sy.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [kind, a, b, c, amp, omega, phi, kCoeff]);

  const quadraticMetrics = useMemo(() => {
    const safeA = Math.abs(a) < 0.05 ? (a >= 0 ? 0.1 : -0.1) : a;
    const h = -b / (2 * safeA);
    const k = safeA * h * h + b * h + c;
    const disc = b * b - 4 * safeA * c;
    const roots: number[] = [];
    if (disc > 0.0001) {
      roots.push((-b - Math.sqrt(disc)) / (2 * safeA), (-b + Math.sqrt(disc)) / (2 * safeA));
    } else if (Math.abs(disc) <= 0.0001) {
      roots.push(h);
    }
    return { safeA, h, k, disc, roots };
  }, [a, b, c]);

  const waveMetrics = useMemo(() => {
    const safeOmega = Math.max(0.2, Math.abs(omega));
    const period = (2 * Math.PI) / safeOmega;
    const phaseShift = -phi / safeOmega;
    return { period, phaseShift };
  }, [omega, phi]);

  const derivativeMetrics = useMemo(() => {
    const y0 = 0.25 * x0 * x0 * x0 - kCoeff * x0;
    const slope = 0.75 * x0 * x0 - kCoeff;
    const xLeft = x0 - 2.2;
    const xRight = x0 + 2.2;
    const yLeft = y0 + slope * (xLeft - x0);
    const yRight = y0 + slope * (xRight - x0);
    return { y0, slope, xLeft, yLeft, xRight, yRight };
  }, [x0, kCoeff]);

  const safeStepIndex = Math.min(activeStepIndex, Math.max(0, workedSteps.length - 1));
  const activeStep = workedSteps[safeStepIndex];
  const xGridValues = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5];
  const yGridValues = [-4, -3, -2, -1, 1, 2, 3, 4];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Zone: Interactive Coordinate Stage */}
      <div className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[var(--accent-text)]">{t.mathStageTitle}</p>
            <p className="font-mono text-sm text-[var(--text-primary)] mt-0.5 tabular-nums">
              {formulaLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={resetParams}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-input)] hover:bg-[var(--bg-elevated)] text-xs font-medium text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            {language === 'ka' ? 'საწყისი' : 'Reset'}
          </button>
        </div>

        <div className="w-full overflow-hidden rounded-lg bg-[#0B1120] border border-[var(--border-subtle)]">
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            className="w-full h-auto block"
            role="img"
            aria-label={formulaLabel}
          >
            {xGridValues.map((gx) => (
              <line
                key={`gx-${gx}`}
                x1={toSvgX(gx)}
                y1={0}
                x2={toSvgX(gx)}
                y2={SVG_H}
                stroke="rgba(148, 163, 184, 0.12)"
                strokeWidth="1"
              />
            ))}
            {yGridValues.map((gy) => (
              <line
                key={`gy-${gy}`}
                x1={0}
                y1={toSvgY(gy)}
                x2={SVG_W}
                y2={toSvgY(gy)}
                stroke="rgba(148, 163, 184, 0.12)"
                strokeWidth="1"
              />
            ))}

            <line
              x1={0}
              y1={toSvgY(0)}
              x2={SVG_W}
              y2={toSvgY(0)}
              stroke="rgba(148, 163, 184, 0.45)"
              strokeWidth="1.5"
            />
            <line
              x1={toSvgX(0)}
              y1={0}
              x2={toSvgX(0)}
              y2={SVG_H}
              stroke="rgba(148, 163, 184, 0.45)"
              strokeWidth="1.5"
            />

            {[-4, -2, 2, 4].map((tick) => (
              <g key={`tick-${tick}`}>
                <text
                  x={toSvgX(tick)}
                  y={toSvgY(0) + 15}
                  textAnchor="middle"
                  className="fill-slate-400 text-[11px] font-mono"
                >
                  {tick}
                </text>
                <text
                  x={toSvgX(0) - 12}
                  y={toSvgY(tick) + 4}
                  textAnchor="end"
                  className="fill-slate-400 text-[11px] font-mono"
                >
                  {tick}
                </text>
              </g>
            ))}

            {kind === 'quadratic' && (
              <line
                x1={toSvgX(quadraticMetrics.h)}
                y1={0}
                x2={toSvgX(quadraticMetrics.h)}
                y2={SVG_H}
                stroke="rgba(56, 189, 248, 0.35)"
                strokeDasharray="5 5"
                strokeWidth="1.5"
              />
            )}

            <path
              d={curvePath}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {kind === 'quadratic' && (
              <>
                {quadraticMetrics.roots.map((rx, idx) => (
                  <circle
                    key={`root-${idx}`}
                    cx={toSvgX(rx)}
                    cy={toSvgY(0)}
                    r="5.5"
                    fill="#10B981"
                    stroke="#0B1120"
                    strokeWidth="2"
                  />
                ))}
                <circle
                  cx={toSvgX(quadraticMetrics.h)}
                  cy={toSvgY(quadraticMetrics.k)}
                  r="6"
                  fill="#F59E0B"
                  stroke="#0B1120"
                  strokeWidth="2"
                />
              </>
            )}

            {kind === 'wave' && (
              <>
                <line
                  x1={0}
                  y1={toSvgY(amp)}
                  x2={SVG_W}
                  y2={toSvgY(amp)}
                  stroke="rgba(16, 185, 129, 0.35)"
                  strokeDasharray="4 4"
                  strokeWidth="1.2"
                />
                <line
                  x1={0}
                  y1={toSvgY(-amp)}
                  x2={SVG_W}
                  y2={toSvgY(-amp)}
                  stroke="rgba(16, 185, 129, 0.35)"
                  strokeDasharray="4 4"
                  strokeWidth="1.2"
                />
              </>
            )}

            {kind === 'derivative' && (
              <>
                <line
                  x1={toSvgX(derivativeMetrics.xLeft)}
                  y1={toSvgY(derivativeMetrics.yLeft)}
                  x2={toSvgX(derivativeMetrics.xRight)}
                  y2={toSvgY(derivativeMetrics.yRight)}
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                />
                <circle
                  cx={toSvgX(x0)}
                  cy={toSvgY(derivativeMetrics.y0)}
                  r="6"
                  fill="#F59E0B"
                  stroke="#0B1120"
                  strokeWidth="2"
                />
              </>
            )}
          </svg>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          {kind === 'quadratic' && (
            <>
              <div className="rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] px-3.5 py-2.5">
                <p className="text-xs text-[var(--text-muted)]">
                  {language === 'ka' ? 'წვერო (h, k)' : 'Vertex (h, k)'}
                </p>
                <p className="font-mono text-sm font-medium text-amber-500 tabular-nums mt-0.5">
                  ({quadraticMetrics.h.toFixed(2)}, {quadraticMetrics.k.toFixed(2)})
                </p>
              </div>
              <div className="rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] px-3.5 py-2.5">
                <p className="text-xs text-[var(--text-muted)]">
                  {language === 'ka' ? 'დისკრიმინანტი Δ' : 'Discriminant Δ'}
                </p>
                <p className="font-mono text-sm font-medium text-[var(--accent-text)] tabular-nums mt-0.5">
                  {quadraticMetrics.disc.toFixed(2)}
                </p>
              </div>
              <div className="rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] px-3.5 py-2.5">
                <p className="text-xs text-[var(--text-muted)]">
                  {language === 'ka' ? 'ნამდვილი ფესვები' : 'Real Roots'}
                </p>
                <p className="font-mono text-sm font-medium text-emerald-500 tabular-nums mt-0.5">
                  {quadraticMetrics.roots.length === 0
                    ? language === 'ka'
                      ? '0 ფესვი'
                      : 'None'
                    : quadraticMetrics.roots.map((r) => r.toFixed(2)).join(', ')}
                </p>
              </div>
            </>
          )}

          {kind === 'wave' && (
            <>
              <div className="rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] px-3.5 py-2.5">
                <p className="text-xs text-[var(--text-muted)]">
                  {language === 'ka' ? 'ამპლიტუდა |A|' : 'Amplitude |A|'}
                </p>
                <p className="font-mono text-sm font-medium text-emerald-500 tabular-nums mt-0.5">
                  {Math.abs(amp).toFixed(2)}
                </p>
              </div>
              <div className="rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] px-3.5 py-2.5">
                <p className="text-xs text-[var(--text-muted)]">
                  {language === 'ka' ? 'პერიოდი T' : 'Period T'}
                </p>
                <p className="font-mono text-sm font-medium text-[var(--accent-text)] tabular-nums mt-0.5">
                  {waveMetrics.period.toFixed(2)} rad
                </p>
              </div>
              <div className="rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] px-3.5 py-2.5">
                <p className="text-xs text-[var(--text-muted)]">
                  {language === 'ka' ? 'ფაზური წანაცვლება' : 'Phase Shift'}
                </p>
                <p className="font-mono text-sm font-medium text-amber-500 tabular-nums mt-0.5">
                  {waveMetrics.phaseShift.toFixed(2)} rad
                </p>
              </div>
            </>
          )}

          {kind === 'derivative' && (
            <>
              <div className="rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] px-3.5 py-2.5">
                <p className="text-xs text-[var(--text-muted)]">
                  {language === 'ka' ? 'წერტილი (x₀, f(x₀))' : 'Point (x₀, f(x₀))'}
                </p>
                <p className="font-mono text-sm font-medium text-[var(--accent-text)] tabular-nums mt-0.5">
                  ({x0.toFixed(2)}, {derivativeMetrics.y0.toFixed(2)})
                </p>
              </div>
              <div className="rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] px-3.5 py-2.5">
                <p className="text-xs text-[var(--text-muted)]">
                  {language === 'ka' ? 'მხების დახრა f′(x₀)' : 'Tangent Slope f′(x₀)'}
                </p>
                <p className="font-mono text-sm font-medium text-amber-500 tabular-nums mt-0.5">
                  {derivativeMetrics.slope.toFixed(2)}
                </p>
              </div>
              <div className="rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] px-3.5 py-2.5">
                <p className="text-xs text-[var(--text-muted)]">
                  {language === 'ka' ? 'ქცევა' : 'Behavior'}
                </p>
                <p className="text-sm font-medium text-emerald-500 mt-0.5">
                  {Math.abs(derivativeMetrics.slope) < 0.08
                    ? language === 'ka'
                      ? 'კრიტიკული (f′ ≈ 0)'
                      : 'Flat / Critical'
                    : derivativeMetrics.slope > 0
                      ? language === 'ka'
                        ? 'ზრდადი (f′ > 0)'
                        : 'Increasing (f′ > 0)'
                      : language === 'ka'
                        ? 'კლებადი (f′ < 0)'
                        : 'Decreasing (f′ < 0)'}
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Right Zone: Parameter Controls & Worked Step Deck */}
      <div className="lg:col-span-5 space-y-5">
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5 space-y-4">
          <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
            {t.mathControlsTitle}
          </h3>

          {kind === 'quadratic' && (
            <div className="space-y-4">
              <label className="block space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-secondary)]">
                    {language === 'ka' ? 'კოეფიციენტი a' : 'Leading coefficient a'}
                  </span>
                  <span className="font-mono text-[var(--accent-text)] tabular-nums">
                    {a.toFixed(1)}
                  </span>
                </div>
                <input
                  type="range"
                  min="-2.5"
                  max="2.5"
                  step="0.1"
                  value={a}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setA(Math.abs(val) < 0.1 ? (val >= 0 ? 0.2 : -0.2) : val);
                  }}
                  className="w-full accent-[var(--accent)] cursor-pointer"
                />
              </label>

              <label className="block space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-secondary)]">
                    {language === 'ka' ? 'კოეფიციენტი b' : 'Linear coefficient b'}
                  </span>
                  <span className="font-mono text-[var(--accent-text)] tabular-nums">
                    {b.toFixed(1)}
                  </span>
                </div>
                <input
                  type="range"
                  min="-4"
                  max="4"
                  step="0.5"
                  value={b}
                  onChange={(e) => setB(Number(e.target.value))}
                  className="w-full accent-[var(--accent)] cursor-pointer"
                />
              </label>

              <label className="block space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-secondary)]">
                    {language === 'ka' ? 'თავისუფალი წევრი c' : 'y-intercept c'}
                  </span>
                  <span className="font-mono text-[var(--accent-text)] tabular-nums">
                    {c.toFixed(1)}
                  </span>
                </div>
                <input
                  type="range"
                  min="-3.5"
                  max="3.5"
                  step="0.5"
                  value={c}
                  onChange={(e) => setC(Number(e.target.value))}
                  className="w-full accent-[var(--accent)] cursor-pointer"
                />
              </label>
            </div>
          )}

          {kind === 'wave' && (
            <div className="space-y-4">
              <label className="block space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-secondary)]">
                    {language === 'ka' ? 'ამპლიტუდა A (ერთეული)' : 'Amplitude A (units)'}
                  </span>
                  <span className="font-mono text-[var(--accent-text)] tabular-nums">
                    {amp.toFixed(1)}
                  </span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="3.5"
                  step="0.1"
                  value={amp}
                  onChange={(e) => setAmp(Number(e.target.value))}
                  className="w-full accent-[var(--accent)] cursor-pointer"
                />
              </label>

              <label className="block space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-secondary)]">
                    {language === 'ka' ? 'სიხშირე ω (რად/ერთ.)' : 'Frequency ω (rad/unit)'}
                  </span>
                  <span className="font-mono text-[var(--accent-text)] tabular-nums">
                    {omega.toFixed(1)}
                  </span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="3.5"
                  step="0.1"
                  value={omega}
                  onChange={(e) => setOmega(Number(e.target.value))}
                  className="w-full accent-[var(--accent)] cursor-pointer"
                />
              </label>

              <label className="block space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-secondary)]">
                    {language === 'ka' ? 'ფაზა φ (რად)' : 'Phase φ (rad)'}
                  </span>
                  <span className="font-mono text-[var(--accent-text)] tabular-nums">
                    {phi.toFixed(2)}
                  </span>
                </div>
                <input
                  type="range"
                  min="-3.14"
                  max="3.14"
                  step="0.15"
                  value={phi}
                  onChange={(e) => setPhi(Number(e.target.value))}
                  className="w-full accent-[var(--accent)] cursor-pointer"
                />
              </label>
            </div>
          )}

          {kind === 'derivative' && (
            <div className="space-y-4">
              <label className="block space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-secondary)]">
                    {language === 'ka' ? 'მხების წერტილი x₀' : 'Tangent Point x₀'}
                  </span>
                  <span className="font-mono text-[var(--accent-text)] tabular-nums">
                    {x0.toFixed(1)}
                  </span>
                </div>
                <input
                  type="range"
                  min="-3.2"
                  max="3.2"
                  step="0.1"
                  value={x0}
                  onChange={(e) => setX0(Number(e.target.value))}
                  className="w-full accent-[var(--accent)] cursor-pointer"
                />
              </label>

              <label className="block space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-secondary)]">
                    {language === 'ka' ? 'წრფივი პარამეტრი k' : 'Linear coefficient k'}
                  </span>
                  <span className="font-mono text-[var(--accent-text)] tabular-nums">
                    {kCoeff.toFixed(1)}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="3"
                  step="0.25"
                  value={kCoeff}
                  onChange={(e) => setKCoeff(Number(e.target.value))}
                  className="w-full accent-[var(--accent)] cursor-pointer"
                />
              </label>
            </div>
          )}
        </div>

        {activeStep && (
          <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono text-[var(--accent-text)] tabular-nums">
                {t.mathStepLabel} {activeStep.stepNumber} / {workedSteps.length}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveStepIndex((i) => Math.max(0, i - 1))}
                  disabled={activeStepIndex === 0}
                  aria-label="Previous step"
                  className="p-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-input)] hover:bg-[var(--bg-elevated)] disabled:opacity-40 text-[var(--text-primary)] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveStepIndex((i) => Math.min(workedSteps.length - 1, i + 1))
                  }
                  disabled={activeStepIndex === workedSteps.length - 1}
                  aria-label="Next step"
                  className="p-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-input)] hover:bg-[var(--bg-elevated)] disabled:opacity-40 text-[var(--text-primary)] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {workedSteps.map((s, idx) => (
                <button
                  key={s.stepNumber}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  className={`flex-1 py-1.5 rounded-md text-xs font-mono tabular-nums transition-colors ${
                    idx === activeStepIndex
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                      : 'bg-[var(--bg-input)] text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)]'
                  }`}
                >
                  0{s.stepNumber}
                </button>
              ))}
            </div>

            <div className="space-y-2.5 pt-1">
              <h4 className="font-medium text-sm text-[var(--text-primary)]">
                {activeStep.title[language]}
              </h4>
              <div className="rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] px-3.5 py-2.5 font-mono text-sm text-[var(--accent-text)] overflow-x-auto">
                {activeStep.expression}
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {activeStep.explanation[language]}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
