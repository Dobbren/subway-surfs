import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import expressIcon from "@/assets/express-icon.png";
import multicaixaIcon from "@/assets/multicaixa-icon.png";
import bnaLogo from "@/assets/bna-logo.jpg";

type Step =
  | "promo" | "register" | "success"
  | "bonus" | "choose" | "form" | "processing" | "failure" | "security" | "activation";

const BANKS = ["BAI", "BFA", "BIC", "Atlântico", "BMA", "BNI", "SOL", "Caixa Angola", "Standard Bank", "Outro"];

const Index = () => {
  const [searchParams] = useSearchParams();
  const initialStep = searchParams.get("step") === "withdraw" ? "bonus" : "promo";
  const [step, setStep] = useState<Step>(initialStep as Step);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ name?: boolean; phone?: boolean }>({});
  const [loading, setLoading] = useState(false);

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

  const handleRegister = () => {
    const newErrors: typeof errors = {};
    if (!fullName.trim()) newErrors.name = true;
    if (!phone.trim()) newErrors.phone = true;
    if (Object.keys(newErrors).length) { setErrors(newErrors); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep("success"); }, 1200);
  };

  const formatPhoneLanding = (value: string) => {
    const digits = value.replace(/\D/g, "").substring(0, 9);
    let formatted = "";
    for (let i = 0; i < digits.length; i++) { if (i === 3 || i === 6) formatted += " "; formatted += digits[i]; }
    setPhone(formatted);
    setErrors((e) => ({ ...e, phone: false }));
  };

  const formatPhoneWithdraw = (value: string) => {
    const v = value.replace(/\D/g, "").substring(0, 9);
    let formatted = "";
    for (let i = 0; i < v.length; i++) { if (i === 3 || i === 6) formatted += " "; formatted += v[i]; }
    setExpressPhone(formatted);
    setPhoneError(false);
  };

  const formatIBAN = (value: string) => { setIbanCode(value.replace(/\D/g, "").substring(0, 21)); };

  const submitForm = () => {
    if (selectedMethod === "express" && expressPhone.replace(/\s/g, "").length < 9) { setPhoneError(true); return; }
    setStep("processing");
  };

  const selectMethod = (method: "express" | "iban") => { setSelectedMethod(method); setStep("form"); };

  const goToGame = () => {
    const target = `/game.html${window.location.search || ""}`;
    window.location.assign(target);
  };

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
      setTimeout(() => {
        const btn = document.getElementById("cta-vsl-btn");
        if (btn) btn.style.display = "block";
      }, 200000);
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
          setTimeout(() => { t.style.opacity = "0"; t.style.transition = "opacity 0.5s"; setTimeout(() => t.remove(), 500); }, 4000);
        }
      }, 7000);
      return () => clearInterval(interval);
    }
  }, [step]);

  const cardBase = "relative z-10 subway-card p-8 w-[90%] max-w-[450px] animate-pop-in";

  return (
    <main 
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-fixed relative overflow-x-hidden p-4"
      style={{ backgroundImage: "url('/assets/preload/hero-bg.jpg')" }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70 z-0" />

      {step === "promo" && (
        <section className={cardBase} aria-labelledby="promo-title">
          <div className="subway-badge bg-accent text-accent-foreground" role="status">🔥 OFERTA ATIVA!</div>
          <div className="text-5xl mt-6 mb-4 animate-bounce-in" aria-hidden="true">🛹</div>
          <h1 id="promo-title" className="font-display text-2xl md:text-3xl text-card-foreground uppercase mb-3 leading-tight tracking-tight">
            GANHE DINHEIRO NO<br />SUBWAY SURFERS
          </h1>
          <p className="text-xs font-black text-secondary uppercase mb-6 tracking-widest">Sua conta foi selecionada para faturar com cada moeda coletada</p>
          <div className="subway-info-box p-5 mb-8 text-left stagger-children">
            <h3 className="text-lg font-black text-card-foreground flex items-center gap-2 mb-4">🛹 Bônus de Saque Imediato</h3>
            {[
              { icon: "💰", text: "Comece com moedas que valem dinheiro real." },
              { icon: "⚡", text: "Multiplicadores aumentam seus ganhos por corrida." },
              { icon: "🏦", text: "Colete moedas e troque por Kwanzas instantâneo." },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 text-sm font-bold text-muted-foreground py-1.5">
                <span className="text-base" aria-hidden="true">{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
          <button 
            onClick={() => setStep("register")} 
            className="subway-btn w-full flex items-center justify-center gap-2 text-xl"
            aria-label="Começar a faturar agora"
          >
            🎮 COMEÇAR A FATURAR
          </button>
          <p className="text-[10px] font-bold text-muted-foreground mt-6 flex items-center justify-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />Oferta limitada · Apenas para novos surfistas
          </p>
        </section>
      )}

      {step === "register" && (
        <section className={cardBase} aria-labelledby="register-title">
          <div className="subway-badge bg-primary text-primary-foreground" role="status">VINCULAR CONTA</div>
          <div className="text-4xl mt-6 mb-4 animate-bounce-in" aria-hidden="true">📋</div>
          <h1 id="register-title" className="font-display text-2xl text-card-foreground uppercase mb-2 leading-tight">CADASTRE-SE E<br />COMECE A GANHAR!</h1>
          <p className="text-xs font-black text-muted-foreground uppercase mb-8 tracking-widest">Vincule sua conta para receber seus ganhos</p>
          <div className="space-y-5 text-left mb-8">
            <div className="group">
              <label htmlFor="fullName" className="block text-[10px] font-black text-card-foreground uppercase mb-2 tracking-widest group-focus-within:text-secondary transition-colors">Nome Completo</label>
              <input 
                id="fullName"
                type="text" 
                value={fullName} 
                onChange={(e) => { setFullName(e.target.value); setErrors((er) => ({ ...er, name: false })); }} 
                placeholder="Seu nome completo"
                aria-required="true"
                aria-invalid={!!errors.name}
                className={`w-full p-4 border rounded-xl text-base font-bold outline-none transition-all bg-card text-card-foreground shadow-sm ${errors.name ? "border-accent ring-2 ring-accent/20" : "border-border focus:border-secondary focus:ring-2 focus:ring-secondary/10"}`} 
              />
              {errors.name && <p className="text-accent text-[10px] font-black uppercase mt-2 tracking-widest" role="alert">Insira o seu nome</p>}
            </div>
            <div className="group">
              <label htmlFor="phone" className="block text-[10px] font-black text-card-foreground uppercase mb-2 tracking-widest group-focus-within:text-secondary transition-colors">Número de Telefone</label>
              <input 
                id="phone"
                type="tel" 
                value={phone} 
                onChange={(e) => formatPhoneLanding(e.target.value)} 
                placeholder="9XX XXX XXX"
                aria-required="true"
                aria-invalid={!!errors.phone}
                className={`w-full p-4 border rounded-xl text-base font-bold outline-none transition-all bg-card text-card-foreground shadow-sm ${errors.phone ? "border-accent ring-2 ring-accent/20" : "border-border focus:border-secondary focus:ring-2 focus:ring-secondary/10"}`} 
              />
              {errors.phone && <p className="text-accent text-[10px] font-black uppercase mt-2 tracking-widest" role="alert">Insira um número válido</p>}
            </div>
          </div>
          <button 
            onClick={handleRegister} 
            disabled={loading} 
            className="subway-btn-secondary w-full text-xl disabled:opacity-70 disabled:scale-100"
            aria-busy={loading}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <span className="w-5 h-5 border-2 border-secondary-foreground/30 border-t-secondary-foreground rounded-full animate-spin" aria-hidden="true" />
                Vinculando...
              </span>
            ) : "🎮 CADASTRAR E JOGAR"}
          </button>
          <p className="text-[10px] font-bold text-muted-foreground mt-6 flex items-center justify-center gap-1.5">
            <span className="text-primary" aria-hidden="true">🔒</span> Seus dados estão protegidos por criptografia
          </p>
        </section>
      )}

      {step === "success" && (
        <section className={cardBase} aria-labelledby="success-title">
          <div className="text-6xl mt-6 mb-4 animate-bounce-in" aria-hidden="true">💰</div>
          <h1 id="success-title" className="font-display text-2xl text-card-foreground uppercase mb-2">CONTA VINCULADA!</h1>
          <p className="text-xs font-black text-muted-foreground uppercase mb-8 tracking-widest">Sua carteira de ganhos está ativa!</p>
          <p className="text-sm font-bold text-card-foreground mb-8">Moedas coletadas agora serão convertidas em saldo real!</p>
          <div className="subway-info-box border-primary/20 bg-primary/5 p-6 text-center mb-8">
            <h3 className="text-lg font-black text-primary flex items-center justify-center gap-2 mb-2">✅ Sistema de Ganhos Ativado!</h3>
            <p className="text-xs font-bold text-muted-foreground">Cada moeda coletada = <span className="text-primary font-black">1.000 Kz</span> na sua carteira</p>
          </div>
          <button onClick={goToGame} className="subway-btn w-full text-xl flex items-center justify-center gap-2">🎮 JOGAR AGORA</button>
          <p className="text-[10px] font-black text-muted-foreground mt-6 uppercase tracking-widest">Saldo mínimo para saque: <span className="text-secondary">110.000 Kz</span></p>
        </section>
      )}

      {step === "bonus" && (
        <section className={cardBase} aria-labelledby="bonus-title">
          <div className="subway-badge bg-accent text-accent-foreground" role="status">🎉 PARABÉNS!</div>
          <div className="text-5xl mt-6 mb-4 animate-bounce-in" aria-hidden="true">🏆</div>
          <h1 id="bonus-title" className="font-display text-2xl text-card-foreground uppercase mb-2">BÓNUS CONCLUÍDO!</h1>
          <p className="text-xs font-black text-muted-foreground uppercase mb-8 tracking-widest">As suas jogadas grátis terminaram</p>
          <p className="text-[10px] font-black text-muted-foreground uppercase mb-2 tracking-[0.2em]">Total ganho</p>
          <div className="subway-info-box p-6 mb-8 bg-primary/5 border-primary/20">
            <span className="text-4xl font-black text-primary font-display tabular-nums tracking-tighter">{amountFormatted}</span>
          </div>
          <p className="text-sm font-bold text-card-foreground mb-8">disponível para levantamento imediato.</p>
          <button onClick={() => setStep("choose")} className="subway-btn w-full text-xl">💰 LEVANTAR AGORA</button>
        </section>
      )}

      {step === "choose" && (
        <section className={cardBase} aria-labelledby="choose-title">
          <div className="subway-badge bg-secondary text-secondary-foreground" role="status">LEVANTAMENTO</div>
          <div className="text-4xl mt-6 mb-4 animate-bounce-in" aria-hidden="true">🏦</div>
          <h1 id="choose-title" className="font-display text-2xl text-card-foreground uppercase mb-2">COMO DESEJA RECEBER?</h1>
          <p className="text-xs font-black text-muted-foreground uppercase mb-8 tracking-widest">Escolha o seu método de saque</p>
          <div className="space-y-4 stagger-children">
            <button onClick={() => selectMethod("express")} className="w-full flex items-center gap-4 subway-info-box p-4 cursor-pointer hover:border-secondary transition-all hover:scale-[1.02] text-left group">
              <img src={expressIcon} alt="" className="w-12 h-12 rounded-xl object-cover border border-border shadow-sm group-hover:border-secondary transition-colors" />
              <div><div className="font-black text-card-foreground text-base">Multicaixa Express</div><div className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Receba no seu Express</div></div>
              <span className="ml-auto text-muted-foreground text-xl group-hover:translate-x-1 transition-transform" aria-hidden="true">›</span>
            </button>
            <button onClick={() => selectMethod("iban")} className="w-full flex items-center gap-4 subway-info-box p-4 cursor-pointer hover:border-secondary transition-all hover:scale-[1.02] text-left group">
              <img src={multicaixaIcon} alt="" className="w-12 h-12 rounded-xl object-cover border border-border shadow-sm group-hover:border-secondary transition-colors" />
              <div><div className="font-black text-card-foreground text-base">Transferência IBAN</div><div className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Qualquer banco de Angola</div></div>
              <span className="ml-auto text-muted-foreground text-xl group-hover:translate-x-1 transition-transform" aria-hidden="true">›</span>
            </button>
          </div>
        </section>
      )}

      {step === "form" && (
        <section className={cardBase} aria-labelledby="form-title">
          <div className="subway-badge bg-primary text-primary-foreground" role="status">VALIDAÇÃO</div>
          <h1 id="form-title" className="font-display text-2xl text-card-foreground uppercase mt-8 mb-2">
            {selectedMethod === "express" ? "MULTICAIXA EXPRESS" : "REGISTRAR IBAN"}
          </h1>
          <p className="text-xs font-black text-muted-foreground uppercase mb-8 tracking-widest">Insira as informações corretamente</p>
          {selectedMethod === "express" ? (
            <div className="text-left mb-8 group">
              <label htmlFor="expressPhone" className="block text-[10px] font-black text-card-foreground uppercase mb-2 tracking-widest group-focus-within:text-secondary transition-colors">Número Express</label>
              <input id="expressPhone" type="tel" value={expressPhone} onChange={(e) => formatPhoneWithdraw(e.target.value)} placeholder="9XX XXX XXX" maxLength={11}
                className={`w-full p-4 border rounded-xl text-base font-bold outline-none transition-all bg-card text-card-foreground shadow-sm ${phoneError ? "border-accent ring-2 ring-accent/20" : "border-border focus:border-secondary focus:ring-2 focus:ring-secondary/10"}`} />
              {phoneError && <p className="text-accent text-[10px] font-black uppercase mt-2 tracking-widest" role="alert">Insira um número válido de Angola</p>}
            </div>
          ) : (
            <div className="space-y-5 text-left mb-8">
              <div className="group">
                <label htmlFor="ibanName" className="block text-[10px] font-black text-card-foreground uppercase mb-2 tracking-widest group-focus-within:text-secondary transition-colors">Nome do Titular</label>
                <input id="ibanName" type="text" value={ibanName} onChange={(e) => setIbanName(e.target.value)} placeholder="Nome completo"
                  className="w-full p-4 border border-border rounded-xl text-base font-bold outline-none bg-card text-card-foreground focus:border-secondary focus:ring-2 focus:ring-secondary/10 transition-all shadow-sm" />
              </div>
              <div className="group">
                <label htmlFor="ibanBank" className="block text-[10px] font-black text-card-foreground uppercase mb-2 tracking-widest group-focus-within:text-secondary transition-colors">Banco</label>
                <select id="ibanBank" value={ibanBank} onChange={(e) => setIbanBank(e.target.value)}
                  className="w-full p-4 border border-border rounded-xl text-base font-bold outline-none bg-card text-card-foreground focus:border-secondary focus:ring-2 focus:ring-secondary/10 transition-all shadow-sm appearance-none"
                  style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.25rem' }}>
                  <option value="">Selecione o banco</option>
                  {BANKS.map((bank) => <option key={bank} value={bank}>{bank}</option>)}
                </select>
              </div>
              <div className="group">
                <label htmlFor="ibanCode" className="block text-[10px] font-black text-card-foreground uppercase mb-2 tracking-widest group-focus-within:text-secondary transition-colors">IBAN (21 dígitos)</label>
                <div className="flex items-center border border-border rounded-xl overflow-hidden focus-within:border-secondary focus-within:ring-2 focus-within:ring-secondary/10 transition-all shadow-sm">
                  <span className="bg-muted px-4 py-4 text-sm font-black text-muted-foreground border-r border-border">AO06</span>
                  <input id="ibanCode" type="tel" value={ibanCode} onChange={(e) => formatIBAN(e.target.value)} placeholder="0000 0000 0000 0000 0000 0" maxLength={21}
                    className="flex-1 p-4 text-base font-bold outline-none bg-card text-card-foreground" />
                </div>
              </div>
            </div>
          )}
          <button onClick={submitForm} className="subway-btn w-full text-lg">CONFIRMAR SAQUE</button>
          <button className="mt-6 text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em] hover:text-secondary transition-colors" onClick={() => setStep("choose")}>← Voltar</button>
        </section>
      )}

      {step === "processing" && (
        <section className={cardBase} aria-labelledby="processing-title">
          <div className="w-14 h-14 border-4 border-muted border-t-secondary rounded-full animate-spin mx-auto mt-6 mb-6" aria-hidden="true" />
          <h1 id="processing-title" className="font-display text-2xl text-card-foreground uppercase mb-2">VERIFICANDO...</h1>
          <p className="text-xs font-black text-muted-foreground uppercase mb-8 tracking-widest">Validando seus dados com o banco</p>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden shadow-inner">
            <div className="h-full bg-secondary rounded-full transition-all duration-[3000ms] ease-linear" style={{ width: progressWidth }} role="progressbar" aria-valuenow={parseInt(progressWidth)} aria-valuemin={0} aria-valuemax={100} />
          </div>
        </section>
      )}

      {step === "failure" && (
        <section className={cardBase} aria-labelledby="failure-title">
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
          <button onClick={() => setStep("security")} className="subway-btn-accent w-full text-base">🔓 RESOLVER BLOQUEIO</button>
        </section>
      )}

      {step === "security" && (
        <section className={cardBase} aria-labelledby="security-title">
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
          <button onClick={() => setStep("activation")} className="subway-btn w-full text-base">🔓 RESOLVER E LIBERAR AGORA</button>
        </section>
      )}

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
          <button id="cta-vsl-btn" onClick={() => {
            window.open('https://pay.clickpayon.com/b5cebe98-e6c4-469d-bd00-f66fd63be437', '_blank');
          }} className="hidden mt-6 subway-btn w-full text-base py-4">💰 LIBERAR MEU SAQUE AGORA</button>
        </section>
      )}

      <div id="toast-container" />
    </main>
  );
};

export default Index;
