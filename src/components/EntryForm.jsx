import React, { useState } from "react";

const CATS = ["Food","Transport","Shopping","Salary","Other"];

export default function EntryForm({ onAdd }){
  const [type, setType] = useState("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATS[0]);
  const [date, setDate] = useState(new Date().toISOString().slice(0,10));
  const [note, setNote] = useState("");

  function submit(e){
    e.preventDefault();
    if(!amount) return;
    onAdd({ type, amount: parseFloat(amount), category, date, note });
    setAmount(""); setNote(""); setType("expense");
    setCategory(CATS[0]); setDate(new Date().toISOString().slice(0,10));
  }

  return (
    <form className="entry-form" onSubmit={submit}>
      <div className="row">
        <select value={type} onChange={e=>setType(e.target.value)}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <input
          placeholder="Amount"
          value={amount}
          onChange={e=>setAmount(e.target.value)}
          type="number" min="0" step="0.01"
        />
      </div>
      <div className="row">
        <select value={category} onChange={e=>setCategory(e.target.value)}>
          {CATS.map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
        <input type="date" value={date} onChange={e=>setDate(e.target.value)}/>
      </div>
      <input
        placeholder="Note (optional)"
        value={note}
        onChange={e=>setNote(e.target.value)}
      />
      <button type="submit">Add Entry</button>
    </form>
  );
}
