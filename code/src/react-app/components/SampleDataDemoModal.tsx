import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  Copy,
  Database,
  Download,
  MessageSquare,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  WifiOff,
  X,
} from "lucide-react";
import {
  COMPLIANCE_SHIELD_URL,
  SAMPLE_GST_ROWS,
  SAMPLE_PERIOD,
  STATUS_META,
  buildWhatsAppNudge,
  computeGstSummary,
  formatINR,
  type GstMatchStatus,
  type GstReconciliationRow,
} from "@/data/complianceShieldSample";

type FilterOption = "ALL" | GstMatchStatus;

const FILTER_OPTIONS: { value: FilterOption; label: string }[] = [
  { value: "ALL", label: "All (6)" },
  { value: "MISSING_IN_GSTR2B", label: "Not Filed" },
  { value: "TAX_RATE_MISMATCH", label: "Rate Gap" },
  { value: "AMOUNT_MISMATCH", label: "Value Diff" },
  { value: "MISSING_IN_BOOKS", label: "Unbooked" },
  { value: "MATCHED", label: "Matched" },
];

function downloadCsv(rows: GstReconciliationRow[]) {
  const headers = [
    "Invoice No",
    "Date",
    "Vendor",
    "GSTIN",
    "Taxable Value (INR)",
    "Books Tax (INR)",
    "GSTR-2B Tax (INR)",
    "Status",
    "Section 16(2)(aa) Flag",
    "Recommended Action",
  ];

  const escapeCell = (val: string | number) => {
    const str = String(val);
    return `"${str.replace(/"/g, '""')}"`;
  };

  const lines = [
    headers.map(escapeCell).join(","),
    ...rows.map((r) =>
      [
        r.invoiceNo,
        r.invoiceDate,
        r.vendorName,
        r.vendorGstin,
        r.taxableValue,
        r.booksTax,
        r.portalTax,
        r.status,
        r.section16Flag,
        r.recommendedAction,
      ]
        .map(escapeCell)
        .join(",")
    ),
  ];

  const blob = new Blob([lines.join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "compliance-shield-sample-reconciliation.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export interface InteractiveGstDemoProps {
  /** Pre-load the sample dataset on mount */
  autoLoad?: boolean;
  /** Display the clear external-app offline/slow fallback banner */
  showFallbackBanner?: boolean;
  /** Optional explanation shown in fallback banner */
  fallbackReason?: string;
}

export function InteractiveGstDemo({
  autoLoad = false,
  showFallbackBanner = false,
  fallbackReason,
}: InteractiveGstDemoProps) {
  const [rows, setRows] = useState<GstReconciliationRow[]>(
    autoLoad ? SAMPLE_GST_ROWS : []
  );
  const [activeFilter, setActiveFilter] = useState<FilterOption>("ALL");
  const [selectedRowId, setSelectedRowId] = useState<string>("inv-02");
  const [copiedNudge, setCopiedNudge] = useState(false);

  useEffect(() => {
    if (autoLoad) {
      setRows((current) => (current.length === 0 ? SAMPLE_GST_ROWS : current));
    }
  }, [autoLoad]);

  const hasData = rows.length > 0;
  const summary = useMemo(() => computeGstSummary(rows), [rows]);

  const filteredRows = useMemo(() => {
    if (activeFilter === "ALL") return rows;
    return rows.filter((r) => r.status === activeFilter);
  }, [rows, activeFilter]);

  const selectedRow = useMemo(() => {
    return (
      rows.find((r) => r.id === selectedRowId) ||
      rows.find((r) => r.status !== "MATCHED") ||
      rows[0] ||
      null
    );
  }, [rows, selectedRowId]);

  const nudgeText = useMemo(
    () => (selectedRow ? buildWhatsAppNudge(selectedRow) : ""),
    [selectedRow]
  );

  const handleLoadSample = () => {
    setRows(SAMPLE_GST_ROWS);
    setActiveFilter("ALL");
    setSelectedRowId("inv-02");
    setCopiedNudge(false);
  };

  const handleReset = () => {
    setRows([]);
    setActiveFilter("ALL");
    setCopiedNudge(false);
  };

  const handleCopyNudge = async () => {
    if (!nudgeText) return;
    try {
      await navigator.clipboard.writeText(nudgeText);
      setCopiedNudge(true);
      window.setTimeout(() => setCopiedNudge(false), 2000);
    } catch {
      setCopiedNudge(false);
    }
  };

  return (
    <div className="space-y-6">
      {showFallbackBanner && (
        <div
          role="status"
          className="rounded-xl border border-[#e5a93b]/35 bg-[#e5a93b]/[0.07] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <WifiOff
              size={18}
              aria-hidden="true"
              className="text-[#e5a93b] mt-0.5 shrink-0"
            />
            <div className="space-y-1">
              <p className="text-sm font-medium text-[#f4f3ee]">
                Showing interactive offline preview
              </p>
              <p className="text-xs sm:text-[13px] leading-[1.55] text-[#d4d4d8]/85">
                {fallbackReason ||
                  "The external Compliance Shield app appears slow, blocked by browser policies, or unreachable right now. Explore the full sample GST reconciliation below or open the live app directly."}
              </p>
            </div>
          </div>

          <a
            href={COMPLIANCE_SHIELD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-semibold text-[#09090b] bg-[#f4f3ee] hover:bg-[#e5a93b] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open Live App</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      )}

      {/* Control bar */}
      <div className="rounded-xl border border-white/10 bg-[#0d131d]/80 p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-index uppercase tracking-[0.06em] px-2.5 py-1 rounded-full border border-[#38bdf8]/35 bg-[#38bdf8]/10 text-[#38bdf8]">
                <Database size={12} aria-hidden="true" />
                {SAMPLE_PERIOD}
              </span>
              <span className="text-xs text-[#a1a1aa]">
                Synthetic demo dataset — no files required
              </span>
            </div>
            <h3 className="font-display text-lg sm:text-xl font-semibold text-[#f4f3ee]">
              Purchase Register vs. GSTR-2B Reconciliation Preview
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-sm font-semibold text-[#09090b] bg-[#e5a93b] hover:bg-[#f4f3ee] transition-colors whitespace-nowrap"
            >
              <Database size={15} aria-hidden="true" />
              <span>{hasData ? "Reload Sample Data" : "Load Sample GST Data"}</span>
            </button>

            {hasData && (
              <>
                <button
                  type="button"
                  onClick={() => downloadCsv(rows)}
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 py-2 text-xs font-medium text-[#f4f3ee] border border-white/15 hover:border-[#38bdf8] hover:text-[#38bdf8] bg-[#070a0f]/70 transition-colors whitespace-nowrap"
                >
                  <Download size={14} aria-hidden="true" />
                  <span>Export .csv</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-3 py-2 text-xs font-medium text-[#a1a1aa] hover:text-[#f4f3ee] transition-colors whitespace-nowrap"
                  aria-label="Reset sample GST data"
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </>
            )}
          </div>
        </div>

        {!hasData ? (
          <div className="mt-6 rounded-lg border border-dashed border-white/15 bg-[#070a0f]/70 p-8 sm:p-10 text-center space-y-4">
            <div className="mx-auto w-11 h-11 rounded-full border border-[#e5a93b]/35 bg-[#e5a93b]/10 flex items-center justify-center">
              <ShieldCheck
                size={20}
                aria-hidden="true"
                className="text-[#e5a93b]"
              />
            </div>
            <div className="space-y-1.5 max-w-md mx-auto">
              <p className="font-display text-lg font-medium text-[#f4f3ee]">
                Try reconciliation without uploading .xlsx or .csv files
              </p>
              <p className="text-sm text-[#a1a1aa] leading-[1.6]">
                Click{" "}
                <strong className="text-[#f4f3ee] font-medium">
                  Load Sample GST Data
                </strong>{" "}
                to populate 6 realistic Indian supplier invoices, Section
                16(2)(aa) risk flags, ITC variance math, and a ready-to-send
                WhatsApp nudge preview.
              </p>
            </div>
            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#09090b] bg-[#f4f3ee] hover:bg-[#e5a93b] transition-colors"
            >
              <Database size={15} aria-hidden="true" />
              <span>Load Sample GST Data</span>
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            {/* Summary KPI row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="rounded-lg border border-rose-400/25 bg-rose-400/[0.06] p-4">
                <p className="text-[11px] font-mono-index uppercase tracking-[0.05em] text-rose-300 flex items-center gap-1.5">
                  <ShieldAlert size={13} aria-hidden="true" />
                  ITC at Risk
                </p>
                <p className="mt-2 font-display text-2xl sm:text-[1.7rem] font-semibold tracking-[-0.02em] text-[#f4f3ee] tabular-nums">
                  {formatINR(summary.itcAtRisk)}
                </p>
                <p className="mt-1 text-xs text-[#a1a1aa]">
                  Sec 16(2)(aa) hold / review
                </p>
              </div>

              <div className="rounded-lg border border-[#e5a93b]/25 bg-[#e5a93b]/[0.06] p-4">
                <p className="text-[11px] font-mono-index uppercase tracking-[0.05em] text-[#e5a93b] flex items-center gap-1.5">
                  <AlertTriangle size={13} aria-hidden="true" />
                  Net Variance
                </p>
                <p className="mt-2 font-display text-2xl sm:text-[1.7rem] font-semibold tracking-[-0.02em] text-[#f4f3ee] tabular-nums">
                  {formatINR(summary.netVariance)}
                </p>
                <p className="mt-1 text-xs text-[#a1a1aa]">
                  Books {formatINR(summary.totalBooksTax)} vs 2B{" "}
                  {formatINR(summary.totalPortalTax)}
                </p>
              </div>

              <div className="rounded-lg border border-emerald-400/25 bg-emerald-400/[0.06] p-4">
                <p className="text-[11px] font-mono-index uppercase tracking-[0.05em] text-emerald-300 flex items-center gap-1.5">
                  <ShieldCheck size={13} aria-hidden="true" />
                  Eligible ITC
                </p>
                <p className="mt-2 font-display text-2xl sm:text-[1.7rem] font-semibold tracking-[-0.02em] text-[#f4f3ee] tabular-nums">
                  {formatINR(summary.eligibleItc)}
                </p>
                <p className="mt-1 text-xs text-[#a1a1aa]">
                  Verified for GSTR-3B claim
                </p>
              </div>

              <div className="rounded-lg border border-[#38bdf8]/25 bg-[#38bdf8]/[0.06] p-4">
                <p className="text-[11px] font-mono-index uppercase tracking-[0.05em] text-[#38bdf8]">
                  Unbooked Portal ITC
                </p>
                <p className="mt-2 font-display text-2xl sm:text-[1.7rem] font-semibold tracking-[-0.02em] text-[#f4f3ee] tabular-nums">
                  {formatINR(summary.unbookedPortalItc)}
                </p>
                <p className="mt-1 text-xs text-[#a1a1aa]">
                  Capture before Sec 16(4)
                </p>
              </div>
            </div>

            {/* Filter tabs */}
            <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-3">
              {FILTER_OPTIONS.map((opt) => {
                const active = activeFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setActiveFilter(opt.value)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                      active
                        ? "border-[#e5a93b]/60 bg-[#e5a93b]/15 text-[#f4f3ee]"
                        : "border-white/10 bg-[#070a0f]/60 text-[#a1a1aa] hover:text-[#f4f3ee] hover:border-white/25"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Reconciliation Table + WhatsApp Nudge side-by-side on xl */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              <div className="xl:col-span-8 overflow-x-auto rounded-lg border border-white/10 bg-[#070a0f]/75">
                <table className="w-full min-w-[680px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-[11px] font-mono-index uppercase tracking-[0.05em] text-[#a1a1aa]">
                      <th className="py-3 px-4 font-medium">Vendor / GSTIN</th>
                      <th className="py-3 px-3 font-medium">Invoice</th>
                      <th className="py-3 px-3 font-medium text-right">
                        Books vs 2B
                      </th>
                      <th className="py-3 px-3 font-medium">Status &amp; Risk</th>
                      <th className="py-3 px-4 font-medium text-right">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.07] text-xs sm:text-[13px]">
                    {filteredRows.map((row) => {
                      const meta = STATUS_META[row.status];
                      const isSelected = selectedRow?.id === row.id;
                      const variance = row.booksTax - row.portalTax;

                      return (
                        <tr
                          key={row.id}
                          onClick={() => {
                            setSelectedRowId(row.id);
                            setCopiedNudge(false);
                          }}
                          className={`cursor-pointer transition-colors ${
                            isSelected
                              ? "bg-white/[0.05]"
                              : "hover:bg-white/[0.025]"
                          }`}
                        >
                          <td className="py-3.5 px-4 align-top">
                            <p className="font-medium text-[#f4f3ee] leading-snug">
                              {row.vendorName}
                            </p>
                            <p className="mt-1 font-mono-index text-[11px] text-[#a1a1aa]">
                              {row.vendorGstin}
                            </p>
                          </td>

                          <td className="py-3.5 px-3 align-top whitespace-nowrap">
                            <p className="font-mono-index text-[#f4f3ee]">
                              {row.invoiceNo}
                            </p>
                            <p className="mt-1 text-[11px] text-[#a1a1aa]">
                              {row.invoiceDate}
                            </p>
                          </td>

                          <td className="py-3.5 px-3 align-top text-right tabular-nums whitespace-nowrap">
                            <p className="text-[#f4f3ee]">
                              {formatINR(row.booksTax)}
                              <span className="text-[#a1a1aa]"> / </span>
                              {formatINR(row.portalTax)}
                            </p>
                            <p
                              className={`mt-1 text-[11px] font-mono-index ${
                                variance === 0
                                  ? "text-emerald-300"
                                  : variance > 0
                                  ? "text-rose-300"
                                  : "text-[#38bdf8]"
                              }`}
                            >
                              {variance === 0
                                ? "Aligned"
                                : `Diff ${formatINR(variance)}`}
                            </p>
                          </td>

                          <td className="py-3.5 px-3 align-top">
                            <span
                              className={`inline-block font-mono-index text-[10px] px-2 py-0.5 rounded border ${meta.badgeClass}`}
                            >
                              {row.status}
                            </span>
                            <p className="mt-1.5 text-[11px] text-[#a1a1aa] leading-snug max-w-[200px]">
                              {row.section16Flag}
                            </p>
                          </td>

                          <td className="py-3.5 px-4 align-top text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedRowId(row.id);
                                setCopiedNudge(false);
                              }}
                              className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded border transition-colors ${
                                isSelected
                                  ? "border-[#e5a93b]/60 bg-[#e5a93b]/15 text-[#e5a93b]"
                                  : "border-white/10 text-[#d4d4d8] hover:border-[#38bdf8]/50 hover:text-[#38bdf8]"
                              }`}
                            >
                              <MessageSquare size={12} aria-hidden="true" />
                              <span>{row.status === "MATCHED" ? "View" : "Nudge"}</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mock WhatsApp Vendor Nudge Preview */}
              {selectedRow && (
                <div className="xl:col-span-4 rounded-lg border border-emerald-400/25 bg-[#07120e]/85 p-4 sm:p-5 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono-index text-[10px] uppercase tracking-[0.06em] text-emerald-300 flex items-center gap-1.5">
                        <MessageSquare size={12} aria-hidden="true" />
                        Mock WhatsApp Nudge Preview
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#f4f3ee]">
                        {selectedRow.vendorName}
                      </p>
                      <p className="text-[11px] font-mono-index text-[#a1a1aa]">
                        {selectedRow.vendorPhone} · {selectedRow.invoiceNo}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-[#0d1c16] p-3.5 text-xs leading-[1.6] text-[#e4e4e7] whitespace-pre-line font-sans">
                    {nudgeText}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyNudge}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-xs font-medium text-[#f4f3ee] border border-emerald-400/40 bg-emerald-400/10 hover:bg-emerald-400/20 transition-colors"
                    >
                      {copiedNudge ? (
                        <>
                          <Check size={13} aria-hidden="true" />
                          <span>Copied message</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          <span>Copy nudge</span>
                        </>
                      )}
                    </button>

                    <a
                      href={COMPLIANCE_SHIELD_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#e5a93b] hover:text-[#f4f3ee] transition-colors"
                    >
                      <span>Run in live app</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface SampleDataDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  autoLoad?: boolean;
  showFallbackBanner?: boolean;
}

export function SampleDataDemoModal({
  isOpen,
  onClose,
  autoLoad = false,
  showFallbackBanner = false,
}: SampleDataDemoModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="compliance-demo-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#070a0f] shadow-[0_24px_80px_-16px_rgba(0,0,0,0.85)]"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-white/10 bg-[#070a0f]/95 backdrop-blur-md">
              <div className="min-w-0">
                <p className="font-mono-index text-[10px] uppercase tracking-[0.06em] text-[#e5a93b]">
                  Featured B2B Case Study · Interactive Preview
                </p>
                <h2
                  id="compliance-demo-modal-title"
                  className="font-display text-lg sm:text-xl font-semibold text-[#f4f3ee] truncate"
                >
                  Compliance Shield — GST Reconciliation Demo
                </h2>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={COMPLIANCE_SHIELD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 text-xs font-semibold text-[#09090b] bg-[#f4f3ee] hover:bg-[#e5a93b] transition-colors whitespace-nowrap"
                >
                  <span>Open Live App</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close demo modal"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 text-[#a1a1aa] hover:text-[#f4f3ee] hover:border-white/30 transition-colors"
                >
                  <X size={17} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-7">
              <InteractiveGstDemo
                autoLoad={autoLoad}
                showFallbackBanner={showFallbackBanner}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SampleDataDemoModal;
