import { useState } from "react";

export default function SearchBar() {
  const [text, setText] = useState("");

  return (
    <div className="card">
      <h3>🔍 Search</h3>

      <input
        type="text"
        placeholder="Type here..."
        onChange={(e) => setText(e.target.value)}
      />

      <p>Uppercase: <b>{text.toUpperCase()}</b></p>
    </div>
  );
}