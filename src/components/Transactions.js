export default function Transactions({ transactions }) {
  return (
    <div className="card">
      <h3>Transaction History</h3>

      {transactions.length === 0 ? (
        <p>No transactions yet</p>
      ) : (
        transactions.slice().reverse().map((t, i) => (
          <div key={i} className="transaction">
            
            {/* LEFT SIDE */}
            <div>
              <p>
                {t.type === "deposit" ? "+" : "-"}${t.amount}
              </p>

              {/* ✅ BANK NAME */}
              <small>
                {t.bank?.toLowerCase()}
              </small>
            </div>

            {/* RIGHT SIDE */}
            <span
              style={{
                color: t.type === "deposit" ? "#22c55e" : "#ef4444",
                textTransform: "capitalize",
              }}
            >
              {t.type}
            </span>
          </div>
        ))
      )}
    </div>
  );
}