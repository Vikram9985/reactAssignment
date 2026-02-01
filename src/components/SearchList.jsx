import { useState } from "react";
import "./SearchList.css";

const names = ["Vikram", "Girish", "Rahul", "Ravi", "Vikas"];

export default function SearchList() {
  const [query, setQuery] = useState("");

  const results = names.filter(n =>
    n.toLowerCase().includes(query.toLowerCase())
  );

  const highlight = name =>
    name.replace(new RegExp(query, "gi"), match => `<b>${match}</b>`);

  return (
    <div className="search-list">
      <h2>Live Search</h2>
      <input className="search-input" placeholder="Search names..." onChange={e => setQuery(e.target.value)} />

      <p className="count">Results: {results.length}</p>

      {results.length === 0 && <p className="empty">No matches found</p>}

      <ul>
        {results.map(n => (
          <li key={n} dangerouslySetInnerHTML={{ __html: highlight(n) }} />
        ))}
      </ul>
    </div>
  );
}
