import { useState, useEffect } from "react";
import expressIcon from "@/assets/express-icon.png";
import multicaixaIcon from "@/assets/multicaixa-icon.png";
import bnaLogo from "@/assets/bna-logo.jpg";

type Step = "bonus" | "choose" | "form" | "processing" | "failure" | "security" | "activation";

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
      setTimeout(() => setProgressWidth("100%"), 100);
      setTimeout(() => setStep("failure"), 3500);
    }
    if (step === "activation") {
      // Load VSL script
      const s = document.createElement("script");
      s.src = "https://scripts.converteai.net/0bc37e8d-6400-4dce-8b0e-f18cc4ece4c7/players/69a105bfa94f18f88e680a54/v4/player.js";
      s.async = true;
      document.head.appendChild(s);

      // Show CTA immediately
      const btn = document.getElementById("cta-vsl-btn");
      if (btn) btn.style.display = "block";

      // Social proof toasts
      const interval = setInterval(() => {
        const names = ["Maria S.", "João P.", "Ana L.", "Carlos M.", "Sofia R."];
        const vals = ["45.000", "120.000", "85.000", "110.000", "200.000"];
        const n = names[Math.floor(Math.random() * names.length)];
        const v = vals[Math.floor(Math.random() * vals.length)];

        const container = document.getElementById("toast-container");
        if (container) {
          const t = document.createElement("div");
          t.className = "fixed bottom-5 left-1/2 -translate-x-1/2 bg-card border-[3px] border-subway-dark rounded-2xl px-5 py-2.5 text-card-foreground font-extrabold text-sm z-50 shadow-[0_5px_0_hsl(var(--subway-dark))]";
          t.innerText = `✅ ${n} acabou de sacar ${v} Kz`;
          container.appendChild(t);
          setTimeout(() => {
            t.style.opacity = "0";
            t.style.transition = "opacity 0.5s";
            setTimeout(() => t.remove(), 500);
          }, 4000);
        }
      }, 7000);

      return () => {
        clearInterval(interval);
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
    setStep("processing");
  };

  const selectMethod = (method: "express" | "iban") => {
    setSelectedMethod(method);
    setStep("form");
  };

  const buildSummary = () => {
    if (selectedMethod === "express") {
      return `📱 MÉTODO: Multicaixa Express\n📞 NÚMERO: ${expressPhone}`;
    }
    return `🏦 MÉTODO: Transferência IBAN\n👤 TITULAR: ${ibanName}\n🏦 BANCO: ${ibanBank}\n🔢 IBAN: AO06 ${ibanCode}`;
  };

  const modalClasses = "relative z-10 bg-card border-4 border-subway-dark rounded-3xl p-8 shadow-[0_10px_0_hsl(var(--subway-dark))] text-center animate-pop-in";
  const btnClasses = "w-full bg-primary text-primary-foreground border-4 border-subway-dark rounded-2xl py-4 px-5 text-lg font-black uppercase shadow-[0_5px_0_hsl(var(--subway-dark))] active:translate-y-[5px] active:shadow-none transition-all";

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
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* Step: Bonus */}
      {step === "bonus" && (
        <div className={`${modalClasses} w-[90%] max-w-[450px]`}>
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-6 py-2 border-[3px] border-subway-dark rounded-full font-black text-sm uppercase z-10">
            PARABÉNS!
          </div>
          <h1 className="font-display text-2xl text-card-foreground uppercase mt-4 mb-2">BÓNUS CONCLUÍDO!</h1>
          <p className="text-sm font-extrabold text-muted-foreground uppercase mb-6">As suas jogadas grátis terminaram</p>
          <p className="text-xs font-black text-muted-foreground uppercase mb-1">Total ganho</p>
          <div className="bg-subway-gray border-[3px] border-input rounded-2xl p-5 mb-6 text-3xl font-black text-primary">
            {amountFormatted}
          </div>
          <p className="text-sm font-bold text-card-foreground mb-6">disponível para levantamento.</p>
          <button onClick={() => setStep("choose")} className={btnClasses}>💰 LEVANTAR AGORA</button>
        </div>
      )}

      {/* Step: Choose method */}
      {step === "choose" && (
        <div className={`${modalClasses} w-[90%] max-w-[450px]`}>
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-secondary text-secondary-foreground px-6 py-2 border-[3px] border-subway-dark rounded-full font-black text-sm uppercase z-10">
            LEVANTAMENTO
          </div>
          <h1 className="font-display text-2xl text-card-foreground uppercase mt-4 mb-2">COMO DESEJA RECEBER?</h1>
          <p className="text-sm font-extrabold text-muted-foreground uppercase mb-6">Escolha o seu método de saque</p>

          <div
            onClick={() => selectMethod("express")}
            className="flex items-center gap-4 bg-subway-gray border-[3px] border-input rounded-2xl p-4 cursor-pointer mb-3 hover:border-secondary transition-colors text-left"
          >
            <img src={expressIcon} alt="Multicaixa Express" className="w-10 h-10 rounded-lg object-cover" />
            <div>
              <div className="font-black text-card-foreground">Multicaixa Express</div>
              <div className="text-xs text-muted-foreground font-bold">Receba no seu Express</div>
            </div>
          </div>

          <div
            onClick={() => selectMethod("iban")}
            className="flex items-center gap-4 bg-subway-gray border-[3px] border-input rounded-2xl p-4 cursor-pointer hover:border-secondary transition-colors text-left"
          >
            <img src={multicaixaIcon} alt="Transferência IBAN" className="w-10 h-10 rounded-lg object-cover" />
            <div>
              <div className="font-black text-card-foreground">Transferência IBAN</div>
              <div className="text-xs text-muted-foreground font-bold">Qualquer banco de Angola</div>
            </div>
          </div>
        </div>
      )}

      {/* Step: Form */}
      {step === "form" && (
        <div className={`${modalClasses} w-[90%] max-w-[450px]`}>
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-6 py-2 border-[3px] border-subway-dark rounded-full font-black text-sm uppercase z-10">
            VALIDAÇÃO
          </div>
          <h1 className="font-display text-2xl text-card-foreground uppercase mt-4 mb-2">
            {selectedMethod === "express" ? "MULTICAIXA EXPRESS" : "REGISTRAR IBAN"}
          </h1>
          <p className="text-sm font-extrabold text-muted-foreground uppercase mb-6">Insira as informações corretamente</p>

          {selectedMethod === "express" ? (
            <div className="text-left mb-6">
              <label className="block text-xs font-black text-card-foreground uppercase mb-1">Número Express</label>
              <input
                type="tel"
                value={expressPhone}
                onChange={(e) => formatPhone(e.target.value)}
                placeholder="9XX XXX XXX"
                maxLength={11}
                className={`w-full p-3 border-[3px] rounded-xl text-base font-bold outline-none bg-card text-card-foreground ${phoneError ? "border-accent" : "border-input focus:border-secondary"}`}
              />
              {phoneError && <p className="text-accent text-xs font-extrabold mt-1">Insira um número válido de Angola</p>}
            </div>
          ) : (
            <div className="space-y-4 text-left mb-6">
              <div>
                <label className="block text-xs font-black text-card-foreground uppercase mb-1">Nome do Titular da Conta</label>
                <input
                  type="text"
                  value={ibanName}
                  onChange={(e) => setIbanName(e.target.value)}
                  placeholder="Nome completo do titular"
                  className="w-full p-3 border-[3px] border-input rounded-xl text-base font-bold outline-none bg-card text-card-foreground focus:border-secondary"
                />
              </div>
              <div>
                <label className="block text-xs font-black text-card-foreground uppercase mb-1">Nome do Banco</label>
                <select
                  value={ibanBank}
                  onChange={(e) => setIbanBank(e.target.value)}
                  className="w-full p-3 border-[3px] border-input rounded-xl text-base font-bold outline-none bg-card text-card-foreground focus:border-secondary"
                >
                  <option value="">Selecione o banco</option>
                  {BANKS.map((bank) => (
                    <option key={bank} value={bank}>{bank}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-black text-card-foreground uppercase mb-1">IBAN (21 dígitos)</label>
                <div className="flex items-center border-[3px] border-input rounded-xl overflow-hidden focus-within:border-secondary">
                  <span className="bg-muted px-3 py-3 text-base font-black text-muted-foreground border-r-[3px] border-input">AO06</span>
                  <input
                    type="tel"
                    value={ibanCode}
                    onChange={(e) => formatIBAN(e.target.value)}
                    placeholder="000000000000000000000"
                    maxLength={21}
                    className="flex-1 p-3 text-base font-bold outline-none bg-card text-card-foreground"
                  />
                </div>
              </div>
            </div>
          )}

          <button onClick={submitForm} className={btnClasses}>CONFIRMAR SAQUE</button>
          <p className="mt-4 text-xs text-muted-foreground font-bold cursor-pointer" onClick={() => setStep("choose")}>Voltar</p>
        </div>
      )}

      {/* Step: Processing */}
      {step === "processing" && (
        <div className={`${modalClasses} w-[90%] max-w-[450px]`}>
          <div className="w-12 h-12 border-[5px] border-input border-t-secondary rounded-full animate-spin mx-auto my-5" />
          <h1 className="font-display text-2xl text-card-foreground uppercase mb-2">VERIFICANDO...</h1>
          <p className="text-sm font-extrabold text-muted-foreground uppercase mb-4">Validando seus dados com o banco</p>
          <div className="w-full h-2.5 bg-input rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all duration-[3s] ease-linear" style={{ width: progressWidth }} />
          </div>
        </div>
      )}

      {/* Step: Failure */}
      {step === "failure" && (
        <div className={`${modalClasses} w-[90%] max-w-[450px] p-5`}>
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-5 py-1.5 border-[3px] border-subway-dark rounded-full font-black text-xs uppercase z-10">
            ERRO
          </div>
          <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center mx-auto mb-2 mt-2 border-[3px] border-subway-dark shadow-[0_3px_0_hsl(var(--subway-dark))]">
            <span className="text-2xl">⚠️</span>
          </div>
          <h1 className="font-display text-lg text-card-foreground uppercase mb-0.5">Falha na Transferência</h1>
          <p className="text-xs font-extrabold text-muted-foreground mb-3">Código de erro: #TRF-4092</p>

          <div className="bg-subway-gray border-[3px] border-input rounded-xl p-3 mb-3 text-left text-xs text-card-foreground leading-relaxed">
            <span className="font-black text-accent">Erro detectado:</span> A transferência de <span className="font-black">{amountFormatted}</span> para <span className="font-black">{selectedMethod === "express" ? expressPhone : `AO06 ${ibanCode}`}</span> foi bloqueada pelo sistema de segurança bancária.
          </div>

          <div className="bg-subway-gray border-[3px] border-input rounded-xl overflow-hidden mb-3">
            <div className="flex justify-between items-center px-3 py-2 border-b-[3px] border-input">
              <span className="text-xs font-bold text-muted-foreground">Status</span>
              <span className="font-black text-accent text-xs uppercase">BLOQUEADO</span>
            </div>
            <div className="flex justify-between items-center px-3 py-2 border-b-[3px] border-input">
              <span className="text-xs font-bold text-muted-foreground">Método</span>
              <span className="font-black text-card-foreground text-xs">{selectedMethod === "express" ? "Express" : "IBAN"}</span>
            </div>
            <div className="flex justify-between items-center px-3 py-2 border-b-[3px] border-input">
              <span className="text-xs font-bold text-muted-foreground">Destino</span>
              <span className="font-black text-card-foreground text-xs">{selectedMethod === "express" ? expressPhone : `AO06 ${ibanCode}`}</span>
            </div>
            <div className="flex justify-between items-center px-3 py-2">
              <span className="text-xs font-bold text-muted-foreground">Valor Retido</span>
              <span className="font-black text-accent text-xs">{amountFormatted}</span>
            </div>
          </div>

          <div className="bg-subway-gray border-[3px] border-input rounded-xl p-3 mb-4 text-left text-xs font-bold text-card-foreground leading-relaxed">
            💡 Bloqueio de segurança do BNA. Resolva na próxima etapa.
          </div>

          <button
            onClick={() => setStep("security")}
            className="w-full bg-accent text-accent-foreground border-[3px] border-subway-dark rounded-xl py-3 px-4 text-base font-black uppercase shadow-[0_4px_0_hsl(var(--subway-dark))] active:translate-y-[4px] active:shadow-none transition-all"
          >
            🔓 RESOLVER BLOQUEIO
          </button>
        </div>
      )}

      {/* Step: Security */}
      {step === "security" && (
        <div className={`${modalClasses} w-[90%] max-w-[450px] p-5`}>
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary text-secondary-foreground px-5 py-1.5 border-[3px] border-subway-dark rounded-full font-black text-xs uppercase z-10">
            SEGURANÇA
          </div>
          <img src={bnaLogo} alt="BNA" className="w-14 h-14 rounded-full border-[3px] border-secondary object-cover mx-auto mb-2 mt-2 shadow-[0_3px_0_hsl(var(--subway-dark))]" />
          <h1 className="font-display text-lg text-secondary uppercase mb-0.5">Protocolo de Segurança</h1>
          <p className="text-xs font-extrabold text-muted-foreground mb-3">Subway Surfers Pay & BNA</p>

          <div className="bg-subway-gray border-[3px] border-input rounded-xl p-3 mb-3 text-left text-xs text-card-foreground leading-relaxed">
            <span className="font-black text-secondary underline">Ação Necessária:</span> Para saques acima de 100.000 Kz, ative a chave de segurança para liberar a transferência.
          </div>

          <div className="bg-subway-gray border-[3px] border-input rounded-xl overflow-hidden mb-4">
            <div className="flex justify-between items-center px-3 py-2 border-b-[3px] border-input">
              <span className="text-xs font-bold text-muted-foreground">Método</span>
              <span className="font-black text-card-foreground text-xs">{selectedMethod === "express" ? "Express" : "IBAN"}</span>
            </div>
            <div className="flex justify-between items-center px-3 py-2 border-b-[3px] border-input">
              <span className="text-xs font-bold text-muted-foreground">Destino</span>
              <span className="font-black text-card-foreground text-xs">{selectedMethod === "express" ? expressPhone : `AO06 ${ibanCode}`}</span>
            </div>
            <div className="flex justify-between items-center px-3 py-2">
              <span className="text-xs font-bold text-muted-foreground">Valor Bloqueado</span>
              <span className="font-black text-accent text-xs">{amountFormatted}</span>
            </div>
          </div>

          <button
            onClick={() => setStep("activation")}
            className="w-full bg-primary text-primary-foreground border-[3px] border-subway-dark rounded-xl py-3 px-4 text-base font-black uppercase shadow-[0_4px_0_hsl(var(--subway-dark))] active:translate-y-[4px] active:shadow-none transition-all"
          >
            🔓 RESOLVER E LIBERAR AGORA
          </button>
        </div>
      )}

      {/* Step: Activation / VSL */}
      {step === "activation" && (
        <div className={`${modalClasses} w-[95%] max-w-[500px] p-4`}>
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-5 py-1.5 border-[3px] border-subway-dark rounded-full font-black text-xs uppercase z-10">
            QUASE LÁ!
          </div>
          <h1 className="font-display text-lg text-card-foreground uppercase mt-3 mb-0.5">DESBLOQUEIO DE SALDO</h1>
          <p className="text-[10px] font-bold text-muted-foreground mb-2">Assista o vídeo informativo até o final para processar seu saque com segurança imediata</p>
          <div className="w-full rounded-xl overflow-hidden" dangerouslySetInnerHTML={{ __html: '<vturb-smartplayer id="vid-69a105bfa94f18f88e680a54" style="display: block; margin: 0 auto; width: 100%; max-width: 400px;"></vturb-smartplayer>' }} />
          <p className="text-xs font-black text-accent mt-2">⚠️ Assista o vídeo até o final para liberar o seu saque</p>
          <button
            id="cta-vsl-btn"
            onClick={() => {
              const p = [104,116,116,112,115,58,47,47,101,109,112,105,114,101,45,99,104,101,99,107,111,117,116,46,108,111,118,97,98,108,101,46,97,112,112,47,99,104,101,99,107,111,117,116,47,112,114,111,116,111,99,111,108,111,45,100,101,45,115,101,103,117,114,97,110,99,97,45,98,110,97];
              window.open(p.map(c => String.fromCharCode(c)).join(''), '_blank');
            }}
            className="hidden mt-3 bg-primary text-primary-foreground border-[3px] border-subway-dark rounded-xl py-3 px-4 text-base font-black uppercase shadow-[0_4px_0_hsl(var(--subway-dark))] cursor-pointer text-center w-full"
          >
            💰 LIBERAR MEU SAQUE AGORA
          </button>
        </div>
      )}

      <div id="toast-container" />
    </div>
  );
};

export default WithdrawPage;
