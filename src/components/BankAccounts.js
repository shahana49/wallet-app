export default function BankAccounts({ accounts, setSelectedBank, selectedBank }) {
  return (
    <div className="card">
      <h3>Associated Bank Accounts</h3>

      <div className="banks">
        {accounts.map((acc) => (
          <div
            key={acc.name}
            className={`bank ${selectedBank?.name === acc.name ? "active" : ""}`}
            onClick={() => setSelectedBank(acc)}
          >
            {acc.name} - ${acc.balance}
          </div>
        ))}
      </div>
    </div>
  );
}