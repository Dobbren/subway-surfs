import { useState } from "react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const [step, setStep] = useState<"promo" | "register" | "success">("promo");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ name?: boolean; phone?: boolean }>({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = () => {
    const newErrors: typeof errors = {};
    if (!fullName.trim()) newErrors.name = true;
    if (!phone.trim()) newErrors.phone = true;
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("success");
    }, 1200);
  };

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, "").substring(0, 9);
    let formatted = "";
    for (let i = 0; i < digits.length; i++) {
      if (i === 3 || i === 6) formatted += " ";
      formatted += digits[i];
    }
    setPhone(formatted);
    setErrors((e) => ({ ...e, phone: false }));
  };

  const cardBase = "relative z-10 subway-card p-8 w-[90%] max-w-[450px] animate-pop-in";

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-fixed relative"
      style={{ backgroundImage: "url('/assets/preload/hero-bg.jpg')" }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/60 to-black/80 z-0" />

      {/* Promo Modal */}
      {step === "promo" && (
        <div className={cardBase}>
          <div className="subway-badge bg-accent text-accent-foreground">
            🔥 OFERTA ATIVA!
          </div>

          <div className="text-5xl mt-5 mb-2 animate-bounce-in">🛹</div>

          <h1 className="font-display text-2xl md:text-3xl text-card-foreground uppercase mb-2 leading-tight">
            GANHE DINHEIRO NO<br />SUBWAY SURFERS
          </h1>
          <p className="text-sm font-extrabold text-secondary uppercase mb-6">
            Sua conta foi selecionada para faturar com cada moeda coletada
          </p>

          <div className="subway-info-box p-5 mb-6 text-left stagger-children">
            <h3 className="text-lg font-black text-card-foreground flex items-center gap-2 mb-3">
              🛹 Bônus de Saque Imediato
            </h3>
            {[
              { icon: "💰", text: "Comece com moedas que valem dinheiro real." },
              { icon: "⚡", text: "Multiplicadores aumentam seus ganhos por corrida." },
              { icon: "🏦", text: "Colete moedas e troque por Kwanzas instantâneo." },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2.5 text-sm font-bold text-muted-foreground py-1">
                <span className="text-base">{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>

          <button
            onClick={() => setStep("register")}
            className="subway-btn w-full flex items-center justify-center gap-2 text-xl"
          >
            🎮 COMEÇAR A FATURAR
          </button>

          <p className="text-xs font-bold text-muted-foreground mt-4 flex items-center justify-center gap-1">
            <span className="inline-block w-2 h-2 bg-primary rounded-full animate-pulse" />
            Oferta limitada · Apenas para novos surfistas
          </p>
        </div>
      )}

      {/* Registration Modal */}
      {step === "register" && (
        <div className={cardBase}>
          <div className="subway-badge bg-primary text-primary-foreground">
            VINCULAR CONTA
          </div>

          <div className="text-4xl mt-5 mb-2 animate-bounce-in">📋</div>

          <h1 className="font-display text-2xl text-card-foreground uppercase mb-2 leading-tight">
            CADASTRE-SE E<br />COMECE A GANHAR!
          </h1>
          <p className="text-sm font-extrabold text-muted-foreground uppercase mb-6">
            Vincule sua conta para receber seus ganhos
          </p>

          <div className="space-y-4 text-left mb-6">
            <div>
              <label className="block text-xs font-black text-card-foreground uppercase mb-1.5 tracking-wide">
                Nome Completo
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  setErrors((er) => ({ ...er, name: false }));
                }}
                placeholder="Seu nome"
                className={`w-full p-3.5 border-[3px] rounded-xl text-base font-bold outline-none transition-all bg-card text-card-foreground ${
                  errors.name ? "border-accent ring-2 ring-accent/30" : "border-input focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                }`}
              />
              {errors.name && <p className="text-accent text-xs font-extrabold mt-1">Insira o seu nome</p>}
            </div>
            <div>
              <label className="block text-xs font-black text-card-foreground uppercase mb-1.5 tracking-wide">
                Número de Telefone
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => formatPhone(e.target.value)}
                placeholder="9XX XXX XXX"
                className={`w-full p-3.5 border-[3px] rounded-xl text-base font-bold outline-none transition-all bg-card text-card-foreground ${
                  errors.phone ? "border-accent ring-2 ring-accent/30" : "border-input focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                }`}
              />
              {errors.phone && <p className="text-accent text-xs font-extrabold mt-1">Insira um número válido</p>}
            </div>
          </div>

          <button
            onClick={handleRegister}
            disabled={loading}
            className="subway-btn-secondary w-full text-xl disabled:opacity-70"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-5 h-5 border-[3px] border-secondary-foreground/30 border-t-secondary-foreground rounded-full animate-spin" />
                Vinculando...
              </span>
            ) : (
              "🎮 CADASTRAR E JOGAR"
            )}
          </button>

          <p className="text-xs font-bold text-muted-foreground mt-4 flex items-center justify-center gap-1">
            🔒 Seus dados estão protegidos por criptografia
          </p>
        </div>
      )}

      {/* Success Modal */}
      {step === "success" && (
        <div className={cardBase}>
          <div className="text-6xl mt-2 mb-2 animate-bounce-in">💰</div>

          <h1 className="font-display text-2xl text-card-foreground uppercase mb-2">
            CONTA VINCULADA!
          </h1>
          <p className="text-sm font-extrabold text-muted-foreground uppercase mb-5">
            Sua carteira de ganhos está ativa!
          </p>
          <p className="text-[15px] font-bold text-card-foreground mb-5">
            Moedas coletadas agora serão convertidas em saldo real!
          </p>

          <div className="subway-info-box border-primary p-5 text-center mb-6">
            <h3 className="text-lg font-black text-card-foreground flex items-center justify-center gap-2 mb-1">
              ✅ Sistema de Ganhos Ativado!
            </h3>
            <p className="text-sm font-bold text-muted-foreground">
              Cada moeda coletada = <span className="text-primary font-black">1.000 Kz</span> na sua carteira
            </p>
          </div>

          <button
            onClick={() => navigate("/game")}
            className="subway-btn w-full text-xl flex items-center justify-center gap-2"
          >
            🎮 JOGAR AGORA
          </button>

          <p className="text-xs font-bold text-muted-foreground mt-4">
            Saldo mínimo para saque: <span className="text-secondary font-black">110.000 Kz</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default LandingPage;