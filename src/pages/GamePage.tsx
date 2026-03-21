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

  return null;
};

export default GamePage;
