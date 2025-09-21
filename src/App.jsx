import React, { useEffect, useMemo, useState } from "react";
import EntryForm from "./components/EntryForm";
import EntryList from "./components/EntryList";
import Summary from "./components/Summary";
import ChartView from "./components/ChartView";

const KEY = "pocketledger.entries.v1";

export default function App(){
  const [entries, setEntries] = useState([]);
  const [filter, setFilter] = useState({ period: "all", category: "all" });

  useEffect(()=> {
    const raw = localStorage.getItem(KEY);
    if(raw) setEntries(JSON.parse(raw));
  }, []);

  useEffect(()=> {
    localStorage.setItem(KEY, JSON.stringify(entries));
  }, [entries]);

  function addEntry(e){
    const newEntry = { id: Date.now().toString(), ...e };
    setEntries(prev => [newEntry, ...prev]);
  }
  function updateEntry(id, updated){
    setEntries(prev => prev.map(it => it.id===id ? {...it, ...updated} : it));
  }
  function deleteEntry(id){
    setEntries(prev => prev.filter(it => it.id !== id));
  }
  function clearAll(){ setEntries([]); }

  const filtered = useMemo(()=> {
    const now = new Date();
    return entries.filter(it => {
      if(filter.category !== "all" && it.category !== filter.category) return false;
      if(filter.period === "7d") {
        const d = new Date(it.date); return (now - d) <= (7*24*60*60*1000);
      }
      if(filter.period === "30d") {
        const d = new Date(it.date); return (now - d) <= (30*24*60*60*1000);
      }
      return true;
    });
  }, [entries, filter]);

  return (
    <div className="app">
      <header><h1>PocketLedger</h1><p>Mini expense tracker • React • localStorage</p></header>
      <main>
        <Summary entries={filtered}/>
        <div className="top-row">
          <EntryForm onAdd={addEntry}/>
          <div className="controls">
            <select value={filter.period} onChange={e => setFilter(s=>({...s, period:e.target.value}))}>
              <option value="all">All time</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
            </select>
            <select value={filter.category} onChange={e => setFilter(s=>({...s, category:e.target.value}))}>
              <option value="all">All categories</option>
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Shopping">Shopping</option>
              <option value="Salary">Salary</option>
              <option value="Other">Other</option>
            </select>
            <button onClick={() => {
              const rows = [["id","type","amount","category","date","note"], ...entries.map(en=>[en.id,en.type,en.amount,en.category,en.date,en.note||""])];
              const csv = rows.map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(",")).join("\n");
              const blob = new Blob([csv],{type:"text/csv;charset=utf-8;"});
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a"); a.href = url; a.download = "pocketledger.csv"; a.click(); URL.revokeObjectURL(url);
            }}>Export CSV</button>
            <button className="danger" onClick={clearAll}>Clear All</button>
          </div>
        </div>

        <ChartView entries={filtered}/>
        <EntryList entries={filtered} onEdit={updateEntry} onDelete={deleteEntry}/>
      </main>
      <footer><small>Built with React • Local data • Quick demo</small></footer>
    </div>
  );
}
