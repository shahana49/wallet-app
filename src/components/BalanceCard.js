import { useState } from "react";

export default function BalanceCard({
  balance,
  setBalance,
  transactions,
  setTransactions,
  accounts,
  setAccounts,
  selectedBank,
}) {
  const [amount, setAmount] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [bankName, setBankName] = useState("");
  const [bankAmount, setBankAmount] = useState("");

  const deposit = () => {
    const value = Number(amount);
    if (!value) return alert("Enter amount");

    let bankNameUsed = "wallet";

    if (selectedBank) {
      const updated = accounts.map(acc =>
        acc.name === selectedBank.name
          ? { ...acc, balance: acc.balance + value }
          : acc
      );

      setAccounts(updated);
      bankNameUsed = selectedBank.name;
    }

    setTransactions([
      ...transactions,
      { type: "deposit", amount: value, bank: bankNameUsed },
    ]);

    setAmount("");
  };

  const withdraw = () => {
    const value = Number(amount);
    if (!value) return alert("Enter amount");

    let bankNameUsed = "wallet";

    if (selectedBank) {
      const updated = accounts.map(acc =>
        acc.name === selectedBank.name && acc.balance >= value
          ? { ...acc, balance: acc.balance - value }
          : acc
      );

      setAccounts(updated);
      bankNameUsed = selectedBank.name;
    }

    setTransactions([
      ...transactions,
      { type: "withdraw", amount: value, bank: bankNameUsed },
    ]);

    setAmount("");
  };

  const addAccount = () => {
    if (!bankName || !bankAmount) return alert("Enter bank details");

    setAccounts([
      ...accounts,
      { name: bankName, balance: Number(bankAmount) },
    ]);

    setBankName("");
    setBankAmount("");
    setShowForm(false);
  };

  return (
    <div className="card">
      <h3>Total Balance</h3>
      <h1 className="balance-amount">
        ${balance.toLocaleString()}
      </h1>

      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="input"
      />

      <div className="buttons">
        <button onClick={deposit}>Add to wallet</button>
        <button onClick={withdraw}>Withdraw</button>
        <button onClick={() => setShowForm(!showForm)}>
          Add Bank Account
        </button>
      </div>

      {showForm && (
        <div>
          <input
            type="text"
            placeholder="Bank Name"
            value={bankName}
            onChange={(e) => setBankName(e.target.value)}
            className="input"
          />

          <input
            type="number"
            placeholder="Amount"
            value={bankAmount}
            onChange={(e) => setBankAmount(e.target.value)}
            className="input"
          />

          <button onClick={addAccount}>Save</button>
        </div>
      )}
    </div>
  );
}