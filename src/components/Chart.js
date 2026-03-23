export default function Chart({ transactions }) {
  const data = transactions.slice(-20);

  return (
    <div className="card">
      <h3>Overall Wallet Chart</h3>

      <div className="chart">
        {data.length === 0 ? (
          <p>No data</p>
        ) : (
          data.map((t, i) => {
            const height = Math.max(t.amount / 10, 10); // ensure visible

            return (
              <div
                key={i}
                className="bar"
                style={{
                  height: `${height}px`,
                  background:
                    t.type === "deposit" ? "#22c55e" : "#ef4444",
                }}
              ></div>
            );
          })
        )}
      </div>
    </div>
  );
}