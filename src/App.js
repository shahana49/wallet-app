import { useState, useEffect } from "react";
import BalanceCard from "./components/BalanceCard";
import Chart from "./components/Chart";
import BankAccounts from "./components/BankAccounts";
import Transactions from "./components/Transactions";
import "./App.css";

function App() {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [selectedBank, setSelectedBank] = useState(null);

  const [accounts, setAccounts] = useState([
    { name: "Citi Bank", balance: 500000 },
    { name: "Barclays", balance: 120353 },
  ]);

  // Auto update total balance from accounts
  useEffect(() => {
    const total = accounts.reduce((sum, acc) => sum + acc.balance, 0);
    setBalance(total);
  }, [accounts]);

  return (
    <div className="app">
      

      <div className="dashboard">
        <div className="left">
          <BalanceCard
            balance={balance}
            setBalance={setBalance}
            transactions={transactions}
            setTransactions={setTransactions}
            accounts={accounts}
            setAccounts={setAccounts}
            selectedBank={selectedBank}
          />

          <BankAccounts
            accounts={accounts}
            setSelectedBank={setSelectedBank}
            selectedBank={selectedBank}
          />

          {selectedBank && (
            <div className="card">
              <h4>Selected Bank</h4>
              <p>
                {selectedBank.name} - ${selectedBank.balance}
              </p>
            </div>
          )}
        </div>

        <div className="right">
          <Chart transactions={transactions} />
          <Transactions transactions={transactions} />
        </div>
      </div>
    </div>
  );
}

export default App;