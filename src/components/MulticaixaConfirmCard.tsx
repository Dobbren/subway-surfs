import React from "react";

interface MulticaixaConfirmCardProps {
  amountNum: number;
  selectedMethod: "express" | "iban";
  expressPhone: string;
  ibanName: string;
  ibanBank: string;
  ibanCode: string;
  onCancel: () => void;
  onConfirm: () => void;
}

const formatMulticaixaKz = (value: number): string => {
  const safe = Number.isFinite(value) ? value : 0;
  const fixed = safe.toFixed(2);
  const [intPart, decPart] = fixed.split(".");
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `Kz ${grouped},${decPart}`;
};

export const MulticaixaConfirmCard: React.FC<MulticaixaConfirmCardProps> = ({
  amountNum,
  selectedMethod,
  expressPhone,
  ibanName,
  ibanBank,
  ibanCode,
  onCancel,
  onConfirm,
}) => {
  const formattedAmount = formatMulticaixaKz(amountNum);
  const cleanPhone = expressPhone.replace(/\s/g, "");
  const formattedIban = ibanCode ? `AO06 ${ibanCode}` : "";

  const recipientPrimary =
    selectedMethod === "express"
      ? cleanPhone || "—"
      : ibanName.trim() || formattedIban || "—";

  const recipientSecondary =
    selectedMethod === "iban" && ibanName.trim()
      ? [ibanBank, formattedIban].filter(Boolean).join(" · ")
      : selectedMethod === "iban" && ibanBank
        ? ibanBank
        : "";

  return (
    <div
      className="relative z-10 w-[92%] max-w-[410px] rounded-2xl overflow-hidden bg-[#F7F7F7] shadow-2xl border border-black/10 animate-pop-in text-center"
      style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}
    >
      {/* Top Multicaixa Orange Header */}
      <div className="bg-[#EF6B00] py-3.5 px-6 flex items-center justify-center gap-3">
        <svg
          viewBox="0 0 64 64"
          className="w-10 h-10 shrink-0"
          aria-hidden="true"
        >
          <g transform="translate(32,32)">
            {Array.from({ length: 8 }).map((_, idx) => (
              <g key={idx} transform={`rotate(${idx * 45})`}>
                <path
                  d="M -6 -13 L 4 -26 L 13 -19 L 4 -8 Z"
                  fill="#D91E18"
                  stroke="#F7941D"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <line
                  x1="1"
                  y1="-19"
                  x2="7"
                  y2="-15"
                  stroke="#F7941D"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </g>
            ))}
            <circle
              cx="0"
              cy="0"
              r="9.5"
              fill="#EF6B00"
              stroke="#F7941D"
              strokeWidth="2.4"
            />
          </g>
        </svg>

        <div className="flex items-baseline text-white select-none leading-none tracking-wider">
          <span className="text-[28px] font-light tracking-[0.06em]">multi</span>
          <span className="text-[28px] font-bold tracking-[0.04em]">caixa</span>
        </div>
      </div>

      {/* Main Details */}
      <div className="px-7 pt-9 pb-8">
        <div>
          <p className="text-[26px] font-bold text-[#111827] leading-tight tracking-tight">
            {formattedAmount}
          </p>
          <p className="text-[14px] font-medium uppercase text-[#EA6300] mt-1 tracking-wide">
            MONTANTE
          </p>
        </div>

        <div className="mt-6">
          <p className="text-[20px] font-normal text-[#111827] leading-snug break-words">
            {recipientPrimary}
          </p>
          {recipientSecondary && (
            <p className="text-[13px] font-medium text-[#4B5563] mt-0.5 break-all">
              {recipientSecondary}
            </p>
          )}
          <p className="text-[14px] font-medium uppercase text-[#EA6300] mt-1 tracking-wide">
            DESTINATÁRIO
          </p>
        </div>

        <div className="mt-6">
          <p className="text-[20px] font-normal text-[#111827] leading-snug">
            Angola Group
          </p>
          <p className="text-[14px] font-medium uppercase text-[#EA6300] mt-1 tracking-wide">
            ORDENANTE
          </p>
        </div>

        {/* Summary Divider Top */}
        <div className="mt-7 border-t border-[#E5E7EB]" />

        <div className="py-5 px-4 space-y-3.5 text-[16px]">
          <div className="flex items-center justify-between text-[#6B7280]">
            <span>Custo</span>
            <span>Isento</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#6B7280]">Total</span>
            <span className="font-bold text-[#111827]">{formattedAmount}</span>
          </div>
        </div>

        {/* Summary Divider Bottom */}
        <div className="border-t border-[#E5E7EB]" />

        {/* Action Buttons */}
        <div className="mt-7 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={onCancel}
            className="min-w-[132px] px-6 py-2.5 rounded-lg bg-[#EDF0F4] hover:bg-[#E2E6EC] active:scale-[0.98] border border-[#D5DAE2] text-[#4B5563] font-medium text-[17px] transition-all cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-w-[132px] px-6 py-2.5 rounded-lg bg-[#F06500] hover:bg-[#DC5C00] active:scale-[0.98] text-white font-medium text-[17px] transition-all shadow-sm cursor-pointer"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
};
