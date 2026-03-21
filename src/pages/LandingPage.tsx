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

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-fixed relative"
      style={{ backgroundImage: "url('/assets/preload/hero-bg.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* Promo Modal */}
      {step === "promo" && (
        <div className="relative z-10 bg-card border-4 border-subway-dark rounded-3xl p-8 w-[90%] max-w-[450px] shadow-[0_10px_0_hsl(var(--subway-dark))] text-center animate-pop-in">
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-6 py-2 border-[3px] border-subway-dark rounded-full font-black text-sm uppercase tracking-wide z-10">
            OFERTA ATIVA!
          </div>

          <h1 className="font-display text-2xl md:text-3xl text-card-foreground uppercase mt-4 mb-2 leading-tight">
            GANHE DINHEIRO NO<br />SUBWAY SURFERS
          </h1>
          <p className="text-sm font-extrabold text-secondary uppercase mb-6">
            Sua conta foi selecionada para faturar com cada moeda coletada
          </p>

          <div className="bg-subway-gray border-[3px] border-input rounded-2xl p-5 mb-6 text-left">
            <h3 className="text-lg font-black text-card-foreground flex items-center gap-2 mb-3">
              🛹 Bônus de Saque Imediato
            </h3>
            <ul className="space-y-2.5">
              {[
                "Comece com moedas que valem dinheiro real.",
                "Multiplicadores aumentam seus ganhos por corrida.",
                "Colete moedas e troque por Kwanzas instantâneo.",
              ].map((text, i) => (
                <li key={i} className="text-sm font-bold text-muted-foreground flex items-start gap-2">
                  <span>💰</span> {text}
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={() => setStep("register")}
            className="w-full bg-primary text-primary-foreground border-4 border-subway-dark rounded-2xl py-4 px-5 text-xl font-black uppercase shadow-[0_5px_0_hsl(var(--subway-dark))] active:translate-y-[5px] active:shadow-none transition-all flex items-center justify-center gap-2"
          >
            🎮 COMEÇAR A FATURAR
          </button>

          <p className="text-xs font-bold text-muted-foreground mt-4">
            Oferta limitada · Apenas para novos surfistas
          </p>
        </div>
      )}

      {/* Registration Modal */}
      {step === "register" && (
        <div className="relative z-10 bg-card border-4 border-subway-dark rounded-3xl p-8 w-[90%] max-w-[450px] shadow-[0_10px_0_hsl(var(--subway-dark))] text-center animate-pop-in">
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-6 py-2 border-[3px] border-subway-dark rounded-full font-black text-sm uppercase z-10">
            VINCULAR CONTA
          </div>

          <h1 className="font-display text-2xl text-card-foreground uppercase mt-4 mb-2 leading-tight">
            CADASTRE-SE E<br />COMECE A GANHAR!
          </h1>
          <p className="text-sm font-extrabold text-muted-foreground uppercase mb-8">
            Vincule sua conta para receber seus ganhos
          </p>

          <div className="space-y-5 text-left mb-6">
            <div>
              <label className="block text-sm font-black text-card-foreground uppercase mb-2">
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
                className={`w-full p-4 border-[3px] rounded-xl text-base font-bold outline-none transition-colors bg-card text-card-foreground ${
                  errors.name ? "border-accent" : "border-input focus:border-secondary"
                }`}
              />
            </div>
            <div>
              <label className="block text-sm font-black text-card-foreground uppercase mb-2">
                Número de Telefone
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => formatPhone(e.target.value)}
                placeholder="9XX XXX XXX"
                className={`w-full p-4 border-[3px] rounded-xl text-base font-bold outline-none transition-colors bg-card text-card-foreground ${
                  errors.phone ? "border-accent" : "border-input focus:border-secondary"
                }`}
              />
            </div>
          </div>

          <button
            onClick={handleRegister}
            disabled={loading}
            className="w-full bg-secondary text-secondary-foreground border-4 border-subway-dark rounded-2xl py-4 px-5 text-xl font-black uppercase shadow-[0_5px_0_hsl(var(--subway-dark))] active:translate-y-[5px] active:shadow-none transition-all disabled:opacity-70"
          >
            {loading ? "Vinculando..." : "🎮 CADASTRAR E JOGAR"}
          </button>

          <p className="text-xs font-bold text-muted-foreground mt-4">
            Seus dados estão protegidos por criptografia.
          </p>
        </div>
      )}

      {/* Success Modal */}
      {step === "success" && (
        <div className="relative z-10 bg-card border-4 border-subway-dark rounded-3xl p-8 w-[90%] max-w-[450px] shadow-[0_10px_0_hsl(var(--subway-dark))] text-center animate-pop-in">
          <div className="text-6xl -mt-5 mb-2">💰</div>

          <h1 className="font-display text-2xl text-card-foreground uppercase mb-2">
            CONTA VINCULADA!
          </h1>
          <p className="text-sm font-extrabold text-muted-foreground uppercase mb-5">
            Sua carteira de ganhos está ativa!
          </p>
          <p className="text-[15px] font-bold text-card-foreground mb-5">
            Moedas coletadas agora serão convertidas em saldo real!
          </p>

          <div className="bg-subway-gray border-[3px] border-primary rounded-2xl p-5 text-center mb-6">
            <h3 className="text-lg font-black text-card-foreground flex items-center justify-center gap-2 mb-1">
              ✅ Sistema de Ganhos Ativado!
            </h3>
            <p className="text-sm font-bold text-muted-foreground">
              Cada moeda coletada = 1.000 Kz na sua carteira
            </p>
          </div>

          <button
            onClick={() => navigate("/game")}
            className="w-full bg-primary text-primary-foreground border-4 border-subway-dark rounded-2xl py-4 px-5 text-xl font-black uppercase shadow-[0_5px_0_hsl(var(--subway-dark))] active:translate-y-[5px] active:shadow-none transition-all flex items-center justify-center gap-2"
          >
            🎮 JOGAR AGORA
          </button>

          <p className="text-xs font-bold text-muted-foreground mt-4">
            Saldo mínimo para saque: 110.000 Kz
          </p>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
