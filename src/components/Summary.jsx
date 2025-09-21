import React, { useMemo } from "react";

export default function Summary({ entries=[] }){
  const { income, expense, balance } = useMemo(()=> {
    const inc = entries.filter(e=>e.type==="income").reduce((s,c)=>s+c.amount,0);
    const exp = entries.filter(e=>e.type==="expense").reduce((s,c)=>s+c.amount,0);
    return { income: inc, expense: exp, balance: inc - exp };
  }, [entries]);

  return (
    <div className="summary-cards">
      <div className="card">
        <div className="label">Income</div>
        <div className="value">₹{income.toFixed(2)}</div>
      </div>
      <div className="card">
        <div className="label">Expense</div>
        <div className="value">₹{expense.toFixed(2)}</div>
      </div>
      <div className="card">
        <div className="label">Balance</div>
        <div className="value">₹{balance.toFixed(2)}</div>
      </div>
    </div>
  );
}
