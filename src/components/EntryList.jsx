import React from "react";

export default function EntryList({ entries=[], onDelete, onEdit }){
  if(!entries.length) return <div className="empty">No entries yet — add one</div>;

  return (
    <table className="entry-table">
      <thead>
        <tr><th>Date</th><th>Type</th><th>Category</th><th>Amount</th><th>Note</th><th/></tr>
      </thead>
      <tbody>
        {entries.map(en=>(
          <tr key={en.id}>
            <td>{en.date}</td>
            <td>{en.type}</td>
            <td>{en.category}</td>
            <td>{en.type==="expense" ? "-₹"+en.amount.toFixed(2) : "₹"+en.amount.toFixed(2)}</td>
            <td>{en.note}</td>
            <td>
              <button onClick={()=> {
                const newNote = prompt("Edit note", en.note||"") ?? en.note;
                const newAmt = prompt("Edit amount", en.amount) ?? en.amount;
                onEdit(en.id, { note: newNote, amount: parseFloat(newAmt) });
              }}>Edit</button>
              <button className="muted" onClick={()=> onDelete(en.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
