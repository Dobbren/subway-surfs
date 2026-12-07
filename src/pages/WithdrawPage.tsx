import { useState, useEffect } from "react";
import expressIcon from "@/assets/express-icon.png";
import multicaixaIcon from "@/assets/multicaixa-icon.png";
import bnaLogo from "@/assets/bna-logo.jpg";
import { MulticaixaConfirmCard } from "@/components/MulticaixaConfirmCard";
import { FacebookLiveVsl } from "@/components/FacebookLiveVsl";

type Step = "bonus" | "choose" | "form" | "confirm" | "processing" | "failure" | "security" | "activation";

const BANKS = ["BAI", "BFA", "BIC", "Atlântico", "BMA", "BNI", "SOL", "Caixa Angola", "Standard Bank", "Outro"];

const WithdrawPage = () => {
  const [step, setStep] = useState<Step>("bonus");
  const [selectedMethod, setSelectedMethod] = useState<"express" | "iban">("express");
  const [expressPhone, setExpressPhone] = useState("");
  const [ibanName, setIbanName] = useState("");
  const [ibanBank, setIbanBank] = useState("");
  const [ibanCode, setIbanCode] = useState("");
  const [phoneError, setPhoneError] = useState(false);
  const [progressWidth, setProgressWidth] = useState("0%");

  const amountStr = typeof window !== "undefined" ? localStorage.getItem("subway_withdrawal_amount") || "110000" : "110000";
  const amountNum = parseFloat(amountStr);
  const amountFormatted = amountNum.toLocaleString("pt-PT").replace(/,/g, ".") + " Kz";

  useEffect(() => {
    if (step === "processing") {
      setProgressWidth("0%");
      const progressTimer = setTimeout(() => setProgressWidth("100%"), 100);
      const nextStepTimer = setTimeout(() => setStep("failure"), 3500);
      return () => {
        clearTimeout(progressTimer);
        clearTimeout(nextStepTimer);
      };
    }
  }, [step]);

  const formatPhone = (value: string) => {
    const v = value.replace(/\D/g, "").substring(0, 9);
    let formatted = "";
    for (let i = 0; i < v.length; i++) {
      if (i === 3 || i === 6) formatted += " ";
      formatted += v[i];
    }
    setExpressPhone(formatted);
    setPhoneError(false);
  };

  const formatIBAN = (value: string) => {
    const v = value.replace(/\D/g, "").substring(0, 21);
    setIbanCode(v);
  };

  const submitForm = () => {
    if (selectedMethod === "express" && expressPhone.replace(/\s/g, "").length < 9) {
      setPhoneError(true);
      return;
    }
    if (selectedMethod === "iban" && ibanName.trim()) {
      try {
        localStorage.setItem("subway_user_name", ibanName.trim());
      } catch {
        // ignore storage errors
      }
    }
    setStep("confirm");
  };

  const selectMethod = (method: "express" | "iban") => {
    setSelectedMethod(method);
    setStep("form");
  };

  const resolvedUserName =
    ibanName.trim() ||
    (typeof window !== "undefined" ? localStorage.getItem("subway_user_name") || "" : "") ||
    "Visitante";

  if (step === "activation") {
    return (
      <FacebookLiveVsl
        userName={resolvedUserName}
        amountFormatted={amountFormatted}
      />
    );
  }

  const cardBase = "relative z-10 subway-card p-8 animate-pop-in";

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-fixed relative overflow-x-hidden animate-[fadeInFromBlack_0.8s_ease-out_forwards]"
      style={{ backgroundImage: "url('/assets/preload/hero-bg.jpg')" }}
    >
      <style>{`
        @keyframes fadeInFromBlack {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
      `}</style>
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/60 to-black/80 z-0" />

      {/* Step: Bonus */}
      {step === "bonus" && (
        <div className={`${cardBase} w-[90%] max-w-[450px]`}>
          <div className="subway-badge bg-accent text-accent-foreground">🎉 PARABÉNS!</div>
          
          <div className="text-5xl mt-5 mb-2 animate-bounce-in">🏆</div>
          
          <h1 className="font-display text-2xl text-card-foreground uppercase mb-2">BÓNUS CONCLUÍDO!</h1>
          <p className="text-sm font-extrabold text-muted-foreground uppercase mb-6">As suas jogadas grátis terminaram</p>
          
          <p className="text-xs font-black text-muted-foreground uppercase mb-2 tracking-wider">Total ganho</p>
          <div className="subway-info-box p-5 mb-6">
            <span className="text-3xl font-black text-primary font-display">{amountFormatted}</span>
          </div>
          
          <p className="text-sm font-bold text-card-foreground mb-6">disponível para levantamento.</p>
          <button onClick={() => setStep("choose")} className="subway-btn w-full text-xl">💰 LEVANTAR AGORA</button>
        </div>
      )}

      {/* Step: Choose method */}
      {step === "choose" && (
        <div className={`${cardBase} w-[90%] max-w-[450px]`}>
          <div className="subway-badge bg-secondary text-secondary-foreground">LEVANTAMENTO</div>
          
          <div className="text-4xl mt-5 mb-2 animate-bounce-in">🏦</div>
          
          <h1 className="font-display text-2xl text-card-foreground uppercase mb-2">COMO DESEJA RECEBER?</h1>
          <p className="text-sm font-extrabold text-muted-foreground uppercase mb-6">Escolha o seu método de saque</p>

          <div className="space-y-3 stagger-children">
            <div
              onClick={() => selectMethod("express")}
              className="flex items-center gap-4 subway-info-box p-4 cursor-pointer hover:border-secondary transition-all hover:scale-[1.02] text-left"
            >
              <img src={expressIcon} alt="Multicaixa Express" className="w-12 h-12 rounded-xl object-cover border-2 border-input shadow-sm" />
              <div>
                <div className="font-black text-card-foreground text-base">Multicaixa Express</div>
                <div className="text-xs text-muted-foreground font-bold">Receba no seu Express</div>
              </div>
              <span className="ml-auto text-muted-foreground text-lg">›</span>
            </div>

            <div
              onClick={() => selectMethod("iban")}
              className="flex items-center gap-4 subway-info-box p-4 cursor-pointer hover:border-secondary transition-all hover:scale-[1.02] text-left"
            >
              <img src={multicaixaIcon} alt="Transferência IBAN" className="w-12 h-12 rounded-xl object-cover border-2 border-input shadow-sm" />
              <div>
                <div className="font-black text-card-foreground text-base">Transferência IBAN</div>
                <div className="text-xs text-muted-foreground font-bold">Qualquer banco de Angola</div>
              </div>
              <span className="ml-auto text-muted-foreground text-lg">›</span>
            </div>
          </div>
        </div>
      )}

      {/* Step: Form */}
      {step === "form" && (
        <div className={`${cardBase} w-[90%] max-w-[450px]`}>
          <div className="subway-badge bg-primary text-primary-foreground">VALIDAÇÃO</div>
          
          <h1 className="font-display text-2xl text-card-foreground uppercase mt-6 mb-2">
            {selectedMethod === "express" ? "MULTICAIXA EXPRESS" : "REGISTRAR IBAN"}
          </h1>
          <p className="text-sm font-extrabold text-muted-foreground uppercase mb-6">Insira as informações corretamente</p>

          {selectedMethod === "express" ? (
            <div className="text-left mb-6">
              <label className="block text-xs font-black text-card-foreground uppercase mb-1.5 tracking-wide">Número Express</label>
              <input
                type="tel"
                value={expressPhone}
                onChange={(e) => formatPhone(e.target.value)}
                placeholder="9XX XXX XXX"
                maxLength={11}
                className={`w-full p-3.5 border-[3px] rounded-xl text-base font-bold outline-none transition-all bg-card text-card-foreground ${phoneError ? "border-accent ring-2 ring-accent/30" : "border-input focus:border-secondary focus:ring-2 focus:ring-secondary/20"}`}
              />
              {phoneError && <p className="text-accent text-xs font-extrabold mt-1">Insira um número válido de Angola</p>}
            </div>
          ) : (
            <div className="space-y-4 text-left mb-6">
              <div>
                <label className="block text-xs font-black text-card-foreground uppercase mb-1.5 tracking-wide">Nome do Titular da Conta</label>
                <input
                  type="text"
                  value={ibanName}
                  onChange={(e) => setIbanName(e.target.value)}
                  placeholder="Nome completo do titular"
                  className="w-full p-3.5 border-[3px] border-input rounded-xl text-base font-bold outline-none bg-card text-card-foreground focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-black text-card-foreground uppercase mb-1.5 tracking-wide">Nome do Banco</label>
                <select
                  value={ibanBank}
                  onChange={(e) => setIbanBank(e.target.value)}
                  className="w-full p-3.5 border-[3px] border-input rounded-xl text-base font-bold outline-none bg-card text-card-foreground focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                >
                  <option value="">Selecione o banco</option>
                  {BANKS.map((bank) => (
                    <option key={bank} value={bank}>{bank}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-black text-card-foreground uppercase mb-1.5 tracking-wide">IBAN (21 dígitos)</label>
                <div className="flex items-center border-[3px] border-input rounded-xl overflow-hidden focus-within:border-secondary focus-within:ring-2 focus-within:ring-secondary/20 transition-all">
                  <span className="bg-muted px-3 py-3.5 text-base font-black text-muted-foreground border-r-[3px] border-input">AO06</span>
                  <input
                    type="tel"
                    value={ibanCode}
                    onChange={(e) => formatIBAN(e.target.value)}
                    placeholder="000000000000000000000"
                    maxLength={21}
                    className="flex-1 p-3.5 text-base font-bold outline-none bg-card text-card-foreground"
                  />
                </div>
              </div>
            </div>
          )}

          <button onClick={submitForm} className="subway-btn w-full text-lg">CONFIRMAR SAQUE</button>
          <p className="mt-4 text-xs text-muted-foreground font-bold cursor-pointer hover:text-card-foreground transition-colors" onClick={() => setStep("choose")}>← Voltar</p>
        </div>
      )}

      {/* Step: Multicaixa Confirm */}
      {step === "confirm" && (
        <MulticaixaConfirmCard
          amountNum={amountNum}
          selectedMethod={selectedMethod}
          expressPhone={expressPhone}
          ibanName={ibanName}
          ibanBank={ibanBank}
          ibanCode={ibanCode}
          onCancel={() => setStep("form")}
          onConfirm={() => {
            setProgressWidth("0%");
            setStep("processing");
          }}
        />
      )}

      {/* Step: Processing */}
      {step === "processing" && (
        <div className={`${cardBase} w-[90%] max-w-[450px]`}>
          <div className="w-14 h-14 border-[5px] border-input border-t-secondary rounded-full animate-spin mx-auto my-5" />
          <h1 className="font-display text-2xl text-card-foreground uppercase mb-2">VERIFICANDO...</h1>
          <p className="text-sm font-extrabold text-muted-foreground uppercase mb-5">Validando seus dados com o banco</p>
          <div className="w-full h-3 bg-input rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-[3s] ease-linear" style={{ width: progressWidth }} />
          </div>
        </div>
      )}

      {/* Step: Failure */}
      {step === "failure" && (
        <div className={`${cardBase} w-[90%] max-w-[450px] p-5`}>
          <div className="subway-badge bg-accent text-accent-foreground">⚠️ ERRO</div>
          
          <div className="w-16 h-16 rounded-full bg-accent/15 flex items-center justify-center mx-auto mb-3 mt-5 border-[3px] border-accent">
            <span className="text-3xl">⚠️</span>
          </div>
          
          <h1 className="font-display text-xl text-card-foreground uppercase mb-1">Falha na Transferência</h1>
          <p className="text-xs font-extrabold text-muted-foreground mb-4">Código de erro: #TRF-4092</p>

          <div className="subway-info-box p-3 mb-3 text-left text-xs text-card-foreground leading-relaxed rounded-xl">
            <span className="font-black text-accent">Erro detectado:</span> A transferência de <span className="font-black">{amountFormatted}</span> para <span className="font-black">{selectedMethod === "express" ? expressPhone : `AO06 ${ibanCode}`}</span> foi bloqueada pelo sistema de segurança bancária.
          </div>

          <div className="subway-info-box rounded-xl overflow-hidden mb-3 p-0">
            {[
              { label: "Status", value: "BLOQUEADO", color: "text-accent" },
              { label: "Método", value: selectedMethod === "express" ? "Express" : "IBAN", color: "text-card-foreground" },
              { label: "Destino", value: selectedMethod === "express" ? expressPhone : `AO06 ${ibanCode}`, color: "text-card-foreground" },
              { label: "Valor Retido", value: amountFormatted, color: "text-accent" },
            ].map((row, i) => (
              <div key={i} className={`flex justify-between items-center px-4 py-2.5 ${i < 3 ? "border-b-[3px] border-input" : ""}`}>
                <span className="text-xs font-bold text-muted-foreground">{row.label}</span>
                <span className={`font-black text-xs uppercase ${row.color}`}>{row.value}</span>
              </div>
            ))}
          </div>

          <div className="subway-info-box p-3 mb-4 text-left text-xs font-bold text-card-foreground leading-relaxed rounded-xl">
            💡 Bloqueio de segurança do BNA. Resolva na próxima etapa.
          </div>

          <button onClick={() => setStep("security")} className="subway-btn-accent w-full">
            🔓 RESOLVER BLOQUEIO
          </button>
        </div>
      )}

      {/* Step: Security */}
      {step === "security" && (
        <div className={`${cardBase} w-[90%] max-w-[450px] p-5`}>
          <div className="subway-badge bg-secondary text-secondary-foreground">🔒 SEGURANÇA</div>
          
          <img src={bnaLogo} alt="BNA" className="w-16 h-16 rounded-full border-[3px] border-secondary object-cover mx-auto mb-3 mt-5 shadow-lg" />
          
          <h1 className="font-display text-xl text-secondary uppercase mb-1">Protocolo de Segurança</h1>
          <p className="text-xs font-extrabold text-muted-foreground mb-4">Subway Surfers Pay & BNA</p>

          <div className="subway-info-box p-3 mb-3 text-left text-xs text-card-foreground leading-relaxed rounded-xl">
            <span className="font-black text-secondary underline">Ação Necessária:</span> Para saques acima de 100.000 Kz, ative a chave de segurança para liberar a transferência.
          </div>

          <div className="subway-info-box rounded-xl overflow-hidden mb-4 p-0">
            {[
              { label: "Método", value: selectedMethod === "express" ? "Express" : "IBAN" },
              { label: "Destino", value: selectedMethod === "express" ? expressPhone : `AO06 ${ibanCode}` },
              { label: "Valor Bloqueado", value: amountFormatted, color: "text-accent" },
            ].map((row, i) => (
              <div key={i} className={`flex justify-between items-center px-4 py-2.5 ${i < 2 ? "border-b-[3px] border-input" : ""}`}>
                <span className="text-xs font-bold text-muted-foreground">{row.label}</span>
                <span className={`font-black text-xs ${row.color || "text-card-foreground"}`}>{row.value}</span>
              </div>
            ))}
          </div>

          <button onClick={() => setStep("activation")} className="subway-btn w-full text-base">
            🔓 RESOLVER E LIBERAR AGORA
          </button>
        </div>
      )}

      <div id="toast-container" />
    </div>
  );
};

export default WithdrawPage;
