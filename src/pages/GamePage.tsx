import { useEffect } from "react";

const GamePage = () => {
  useEffect(() => {
    // Redirect to the static game.html
    window.location.href = "/game.html";
  }, []);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <p className="text-foreground font-display text-xl animate-pulse-glow">
        Carregando jogo...
      </p>
    </div>
  );
};

export default GamePage;
