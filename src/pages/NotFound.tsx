import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-fixed relative"
      style={{ backgroundImage: "url('/assets/preload/hero-bg.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/70 z-0" />

      <div className="relative z-10 subway-card p-8 w-[90%] max-w-[400px] animate-pop-in">
        <div className="subway-badge bg-accent text-accent-foreground">ERRO</div>

        <div className="text-6xl mt-4 mb-3 animate-bounce-in">🚇</div>

        <h1 className="font-display text-4xl text-card-foreground uppercase mb-2">404</h1>
        <p className="text-sm font-extrabold text-muted-foreground uppercase mb-6">
          Esta rota não existe, surfista!
        </p>

        <a href="/" className="subway-btn block w-full text-center no-underline">
          🏠 VOLTAR AO INÍCIO
        </a>
      </div>
    </div>
  );
};

export default NotFound;