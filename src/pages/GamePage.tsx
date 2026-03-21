import { useEffect } from "react";

const GamePage = () => {
  useEffect(() => {
    const target = `/game.html${window.location.search || ""}`;
    window.location.assign(target);
  }, []);

  return null;
};

export default GamePage;
