import React, { useMemo } from "react";

export default function ChartView({ entries=[] }){
  const categoryTotals = useMemo(()=> {
    const map = {};
    entries.forEach(e=>{
      if(e.type!=="expense") return;
      map[e.category] = (map[e.category]||0) + Number(e.amount);
    });
    return Object.entries(map).sort((a,b)=>b[1]-a[1]);
  }, [entries]);

  if(!categoryTotals.length) return <div className="chart-empty">Add expenses to see category breakdown</div>;

  const total = categoryTotals.reduce((s,[,v])=>s+v,0);
  return (
    <div className="chart">
      {categoryTotals.map(([cat,amt]) => {
        const pct = ((amt/total)*100).toFixed(0);
        return (
          <div className="bar-row" key={cat}>
            <div className="cat">{cat}</div>
            <div className="bar"><div style={{width: `${pct}%`}} className="bar-fill"/></div>
            <div className="amt">₹{amt.toFixed(0)} ({pct}%)</div>
          </div>
        );
      })}
    </div>
  );
}
