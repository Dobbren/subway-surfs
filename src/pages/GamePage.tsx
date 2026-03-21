const GamePage = () => {
  return (
    <iframe
      src="/game.html"
      title="Subway Surfers"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        border: "none",
        margin: 0,
        padding: 0,
        overflow: "hidden",
      }}
      allowFullScreen
      allow="autoplay"
    />
  );
};

export default GamePage;
