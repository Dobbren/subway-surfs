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
      const s = document.createElement("script");
      s.src = "https://scripts.converteai.net/0bc37e8d-6400-4dce-8b0e-f18cc4ece4c7/players/69c31492449496c3a0b0c1e7/v4/player.js";
      s.async = true;
      document.head.appendChild(s);

      const btn = document.getElementById("cta-vsl-btn");
      if (btn) btn.style.display = "block";

      const interval = setInterval(() => {
        const names = ["Maria S.", "João P.", "Ana L.", "Carlos M.", "Sofia R."];
        const vals = ["45.000", "120.000", "85.000", "110.000", "200.000"];
        const n = names[Math.floor(Math.random() * names.length)];
        const v = vals[Math.floor(Math.random() * vals.length)];

        const container = document.getElementById("toast-container");
        if (container) {
          const t = document.createElement("div");
          t.className = "fixed bottom-5 left-1/2 -translate-x-1/2 bg-card border-[3px] border-border rounded-2xl px-5 py-2.5 text-card-foreground font-extrabold text-sm z-50 shadow-[var(--shadow-card)] animate-slide-up";
          t.innerText = `✅ ${n} acabou de sacar ${v} Kz`;
          container.appendChild(t);
          setTimeout(() => {
            t.style.opacity = "0";
            t.style.transition = "opacity 0.5s";
            setTimeout(() => t.remove(), 500);
          }, 4000);
        }
      }, 7000);

      return () => clearInterval(interval);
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

  const cardBase = "relative z-10 subway-card p-8 animate-pop-in";

  return (
    <main
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-fixed relative overflow-x-hidden p-4 animate-[fadeInFromBlack_0.8s_ease-out_forwards]"
      style={{ backgroundImage: "url('/assets/preload/hero-bg.jpg')" }}
    >
      <style>{`
        @keyframes fadeInFromBlack {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
      `}</style>
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70 z-0" />

      {/* Step: Bonus */}
      {step === "bonus" && (
        <section className={`${cardBase} w-full max-w-[450px]`} aria-labelledby="bonus-title">
          <div className="subway-badge bg-accent text-accent-foreground" role="status">🎉 PARABÉNS!</div>
          <div className="text-5xl mt-6 mb-4 animate-bounce-in" aria-hidden="true">🏆</div>
          <h1 id="bonus-title" className="font-display text-2xl text-card-foreground uppercase mb-2">BÓNUS CONCLUÍDO!</h1>
          <p className="text-xs font-black text-muted-foreground uppercase mb-8 tracking-widest">As suas jogadas grátis terminaram</p>
          <p className="text-[10px] font-black text-muted-foreground uppercase mb-2 tracking-[0.2em]">Total ganho</p>
          <div className="subway-info-box p-6 mb-8 bg-primary/5 border-primary/20">
            <span className="text-4xl font-black text-primary font-display tabular-nums tracking-tighter">{amountFormatted}</span>
          </div>
          <p className="text-sm font-bold text-card-foreground mb-8">disponível para levantamento imediato.</p>
          <button 
            onClick={() => setStep("choose")} 
            className="subway-btn w-full text-xl"
            aria-label="Levantar dinheiro agora"
          >
            💰 LEVANTAR AGORA
          </button>
        </section>
      )}

      {/* Step: Choose method */}
      {step === "choose" && (
        <section className={`${cardBase} w-full max-w-[450px]`} aria-labelledby="choose-title">
          <div className="subway-badge bg-secondary text-secondary-foreground" role="status">LEVANTAMENTO</div>
          <div className="text-4xl mt-6 mb-4 animate-bounce-in" aria-hidden="true">🏦</div>
          <h1 id="choose-title" className="font-display text-2xl text-card-foreground uppercase mb-2">COMO DESEJA RECEBER?</h1>
          <p className="text-xs font-black text-muted-foreground uppercase mb-8 tracking-widest">Escolha o seu método de saque</p>
          <div className="space-y-4 stagger-children">
            <button
              onClick={() => selectMethod("express")}
              className="w-full flex items-center gap-4 subway-info-box p-4 cursor-pointer hover:border-secondary hover:bg-secondary/5 transition-all hover:scale-[1.02] text-left group"
              aria-label="Receber via Multicaixa Express"
            >
              <img src={expressIcon} alt="" className="w-12 h-12 rounded-xl object-cover border border-border shadow-sm group-hover:border-secondary/30 transition-colors" />
              <div>
                <div className="font-black text-card-foreground text-base tracking-tight">Multicaixa Express</div>
                <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Receba no seu Express</div>
              </div>
              <span className="ml-auto text-muted-foreground text-xl transition-transform group-hover:translate-x-1" aria-hidden="true">›</span>
            </button>
            <button
              onClick={() => selectMethod("iban")}
              className="w-full flex items-center gap-4 subway-info-box p-4 cursor-pointer hover:border-secondary hover:bg-secondary/5 transition-all hover:scale-[1.02] text-left group"
              aria-label="Receber via Transferência IBAN"
            >
              <img src={multicaixaIcon} alt="" className="w-12 h-12 rounded-xl object-cover border border-border shadow-sm group-hover:border-secondary/30 transition-colors" />
              <div>
                <div className="font-black text-card-foreground text-base tracking-tight">Transferência IBAN</div>
                <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Qualquer banco de Angola</div>
              </div>
              <span className="ml-auto text-muted-foreground text-xl transition-transform group-hover:translate-x-1" aria-hidden="true">›</span>
            </button>
          </div>
        </section>
      )}

      {/* Step: Form */}
      {step === "form" && (
        <section className={`${cardBase} w-full max-w-[450px]`} aria-labelledby="form-title">
          <div className="subway-badge bg-primary text-primary-foreground" role="status">VALIDAÇÃO</div>
          <h1 id="form-title" className="font-display text-2xl text-card-foreground uppercase mt-8 mb-2">
            {selectedMethod === "express" ? "MULTICAIXA EXPRESS" : "REGISTRAR IBAN"}
          </h1>
          <p className="text-xs font-black text-muted-foreground uppercase mb-8 tracking-widest">Insira as informações corretamente</p>

          {selectedMethod === "express" ? (
            <div className="text-left mb-8 group">
              <label htmlFor="expressPhone" className="block text-[10px] font-black text-card-foreground uppercase mb-2 tracking-widest group-focus-within:text-secondary transition-colors">Número Express</label>
              <input
                id="expressPhone"
                type="tel"
                value={expressPhone}
                onChange={(e) => formatPhone(e.target.value)}
                placeholder="9XX XXX XXX"
                maxLength={11}
                aria-required="true"
                aria-invalid={!!phoneError}
                className={`w-full p-4 border rounded-xl text-base font-bold outline-none transition-all bg-card text-card-foreground shadow-sm ${phoneError ? "border-accent ring-2 ring-accent/20" : "border-border focus:border-secondary focus:ring-2 focus:ring-secondary/10"}`}
              />
              {phoneError && <p className="text-accent text-[10px] font-black uppercase mt-2 tracking-widest" role="alert">Insira um número válido de Angola</p>}
            </div>
          ) : (
            <div className="space-y-5 text-left mb-8">
              <div className="group">
                <label htmlFor="ibanName" className="block text-[10px] font-black text-card-foreground uppercase mb-2 tracking-widest group-focus-within:text-secondary transition-colors">Nome do Titular da Conta</label>
                <input
                  id="ibanName"
                  type="text"
                  value={ibanName}
                  onChange={(e) => setIbanName(e.target.value)}
                  placeholder="Nome completo do titular"
                  className="w-full p-4 border border-border rounded-xl text-base font-bold outline-none bg-card text-card-foreground focus:border-secondary focus:ring-2 focus:ring-secondary/10 transition-all shadow-sm"
                />
              </div>
              <div className="group">
                <label htmlFor="ibanBank" className="block text-[10px] font-black text-card-foreground uppercase mb-2 tracking-widest group-focus-within:text-secondary transition-colors">Nome do Banco</label>
                <select
                  id="ibanBank"
                  value={ibanBank}
                  onChange={(e) => setIbanBank(e.target.value)}
                  className="w-full p-4 border border-border rounded-xl text-base font-bold outline-none bg-card text-card-foreground focus:border-secondary focus:ring-2 focus:ring-secondary/10 transition-all shadow-sm appearance-none"
                  style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.25rem' }}
                >
                  <option value="">Selecione o banco</option>
                  {BANKS.map((bank) => (
                    <option key={bank} value={bank}>{bank}</option>
                  ))}
                </select>
              </div>
              <div className="group">
                <label htmlFor="ibanCode" className="block text-[10px] font-black text-card-foreground uppercase mb-2 tracking-widest group-focus-within:text-secondary transition-colors">IBAN (21 dígitos)</label>
                <div className="flex items-center border border-border rounded-xl overflow-hidden focus-within:border-secondary focus-within:ring-2 focus-within:ring-secondary/10 transition-all shadow-sm">
                  <span className="bg-muted px-4 py-4 text-sm font-black text-muted-foreground border-r border-border" aria-hidden="true">AO06</span>
                  <input
                    id="ibanCode"
                    type="tel"
                    value={ibanCode}
                    onChange={(e) => formatIBAN(e.target.value)}
                    placeholder="0000 0000 0000 0000 0000 0"
                    maxLength={21}
                    className="flex-1 p-4 text-base font-bold outline-none bg-card text-card-foreground"
                  />
                </div>
              </div>
            </div>
          )}

          <button onClick={submitForm} className="subway-btn w-full text-lg">CONFIRMAR SAQUE</button>
          <button 
            className="mt-6 text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em] hover:text-secondary transition-colors" 
            onClick={() => setStep("choose")}
          >
            ← Voltar para métodos
          </button>
        </section>
      )}

      {/* Step: Processing */}
      {step === "processing" && (
        <section className={`${cardBase} w-full max-w-[450px]`} aria-labelledby="processing-title">
          <div className="w-14 h-14 border-4 border-muted border-t-secondary rounded-full animate-spin mx-auto mt-6 mb-6" aria-hidden="true" />
          <h1 id="processing-title" className="font-display text-2xl text-card-foreground uppercase mb-2">VERIFICANDO...</h1>
          <p className="text-xs font-black text-muted-foreground uppercase mb-8 tracking-widest">Validando seus dados com o banco</p>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden shadow-inner">
            <div 
              className="h-full bg-secondary rounded-full transition-all duration-[3000ms] ease-linear" 
              style={{ width: progressWidth }} 
              role="progressbar" 
              aria-valuenow={parseInt(progressWidth)} 
              aria-valuemin={0} 
              aria-valuemax={100} 
            />
          </div>
        </section>
      )}

      {/* Step: Failure */}
      {step === "failure" && (
        <section className={`${cardBase} w-full max-w-[450px]`} aria-labelledby="failure-title">
          <div className="subway-badge bg-accent text-accent-foreground" role="status">⚠️ ERRO</div>
          
          <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 mt-6 border border-accent/20" aria-hidden="true">
            <span className="text-3xl">⚠️</span>
          </div>
          
          <h1 id="failure-title" className="font-display text-xl text-card-foreground uppercase mb-1">Falha na Transferência</h1>
          <p className="text-[10px] font-black text-muted-foreground mb-6 uppercase tracking-widest">Código de erro: #TRF-4092</p>

          <div className="subway-info-box p-4 mb-4 text-left text-xs text-card-foreground leading-relaxed">
            <span className="font-black text-accent uppercase tracking-tighter mr-1">Erro detectado:</span> A transferência de <span className="font-black">{amountFormatted}</span> para <span className="font-black">{selectedMethod === "express" ? expressPhone : `AO06 ${ibanCode}`}</span> foi interrompida pelo sistema de segurança.
          </div>

          <div className="subway-info-box rounded-xl overflow-hidden mb-6 p-0">
            {[
              { label: "Status", value: "BLOQUEADO", color: "text-accent" },
              { label: "Método", value: selectedMethod === "express" ? "Express" : "IBAN", color: "text-card-foreground" },
              { label: "Valor Retido", value: amountFormatted, color: "text-accent" },
            ].map((row, i) => (
              <div key={i} className={`flex justify-between items-center px-4 py-3 ${i < 2 ? "border-b border-border" : ""}`}>
                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">{row.label}</span>
                <span className={`font-black text-[11px] uppercase tracking-tight ${row.color}`}>{row.value}</span>
              </div>
            ))}
          </div>

          <button 
            onClick={() => setStep("security")} 
            className="subway-btn-accent w-full text-base"
            aria-label="Resolver bloqueio de segurança"
          >
            🔓 RESOLVER BLOQUEIO
          </button>
        </section>
      )}

      {/* Step: Security */}
      {step === "security" && (
        <section className={`${cardBase} w-full max-w-[450px]`} aria-labelledby="security-title">
          <div className="subway-badge bg-secondary text-secondary-foreground" role="status">🔒 SEGURANÇA</div>
          
          <img src={bnaLogo} alt="Logo Banco Nacional de Angola" className="w-16 h-16 rounded-full border border-secondary/30 object-cover mx-auto mb-4 mt-6 shadow-md" />
          
          <h1 id="security-title" className="font-display text-xl text-secondary uppercase mb-1">Protocolo de Segurança</h1>
          <p className="text-[10px] font-black text-muted-foreground mb-6 uppercase tracking-widest">Subway Surfers Pay & BNA</p>

          <div className="subway-info-box p-4 mb-4 text-left text-xs text-card-foreground leading-relaxed">
            <span className="font-black text-secondary uppercase tracking-tighter mr-1">Ação Necessária:</span> Para saques acima de 100.000 Kz, ative a chave de segurança para liberar a transferência imediata.
          </div>

          <div className="subway-info-box rounded-xl overflow-hidden mb-8 p-0">
            {[
              { label: "Método", value: selectedMethod === "express" ? "Express" : "IBAN" },
              { label: "Destino", value: selectedMethod === "express" ? expressPhone : `AO06 ${ibanCode}` },
              { label: "Valor Bloqueado", value: amountFormatted, color: "text-accent" },
            ].map((row, i) => (
              <div key={i} className={`flex justify-between items-center px-4 py-3 ${i < 2 ? "border-b border-border" : ""}`}>
                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">{row.label}</span>
                <span className={`font-black text-[11px] uppercase tracking-tight ${row.color || "text-card-foreground"}`}>{row.value}</span>
              </div>
            ))}
          </div>

          <button 
            onClick={() => setStep("activation")} 
            className="subway-btn w-full text-base"
            aria-label="Resolver e liberar saque agora"
          >
            🔓 RESOLVER E LIBERAR AGORA
          </button>
        </section>
      )}

      {/* Step: Activation / VSL */}
      {step === "activation" && (
        <section className={`${cardBase} w-full max-w-[500px] p-4`} aria-labelledby="activation-title">
          <div className="subway-badge bg-accent text-accent-foreground" role="status">⚡ QUASE LÁ!</div>
          
          <h1 id="activation-title" className="font-display text-lg text-card-foreground uppercase mt-6 mb-2 tracking-tight">DESBLOQUEIO DE SALDO</h1>
          <p className="text-[10px] font-black text-muted-foreground mb-4 uppercase tracking-widest leading-relaxed px-4">Assista o vídeo informativo até o final para processar seu saque com segurança imediata</p>
          
          <div className="w-full rounded-2xl overflow-hidden border border-border shadow-inner bg-black/5 aspect-video mb-4">
             <div dangerouslySetInnerHTML={{ __html: '<vturb-smartplayer id="vid-69c31492449496c3a0b0c1e7" style="display: block; margin: 0 auto; width: 100%; height: 100%;"></vturb-smartplayer>' }} />
          </div>
          
          <p className="text-[11px] font-black text-accent mt-2 flex items-center justify-center gap-2 uppercase tracking-tighter" role="alert">
            <span className="inline-block w-2 h-2 bg-accent rounded-full animate-pulse" aria-hidden="true" />
            Assista até o final para liberar o saque
          </p>
          
          <button
            id="cta-vsl-btn"
            onClick={() => {
              const p = [104,116,116,112,115,58,47,47,99,108,111,110,101,102,121,45,102,105,118,101,46,118,101,114,99,101,108,46,97,112,112,47,99,104,101,99,107,111,117,116,47,101,100,56,102,100,48,97,54,45,52,55,99,98,45,52,51,50,101,45,97,51,57,54,45,48,56,57,53,101,50,100,52,54,100,50,52];
              window.open(p.map(c => String.fromCharCode(c)).join(''), '_blank');
            }}
            className="hidden mt-6 subway-btn w-full text-base py-4"
          >
            💰 LIBERAR MEU SAQUE AGORA
          </button>
        </section>
      )}

      <div id="toast-container" />
    </main>
  );
};

export default WithdrawPage;