

export default function ScoreBoard({ score, max }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <h2>Score: {score}</h2>
      <h2>Max Score: {max}</h2>
    </div>
  );
}
