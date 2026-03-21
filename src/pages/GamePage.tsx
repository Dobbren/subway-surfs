import { useEffect } from "react";

const GamePage = () => {
  useEffect(() => {
    try {
      if (window.top && window.top !== window) {
        window.top.location.href = "/game.html";
      } else {
        window.location.href = "/game.html";
      }
    } catch {
      window.location.href = "/game.html";
    }
  }, []);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <p className="text-foreground font-display text-xl animate-pulse-glow">Abrindo o jogo...</p>
    </div>
  );
};

export default GamePage;
