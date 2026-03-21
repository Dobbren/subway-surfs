const GamePage = () => {
  return (
    <iframe
      src="/game.html"
      className="w-screen h-screen border-none"
      style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
      allow="autoplay; fullscreen"
    />
  );
};

export default GamePage;
