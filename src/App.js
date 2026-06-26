import React, { useState } from "react";
import "./App.css";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [unit, setUnit] = useState("bytes");
  const [results, setResults] = useState({});

  const units = {
    bytes: 1,
    KB: 1024,
    MB: 1024 ** 2,
    GB: 1024 ** 3,
  };

  const convert = () => {
    if (!inputValue) return;
    const valueInBytes = parseFloat(inputValue) * units[unit];
    const newResults = {
      bytes: valueInBytes,
      KB: Number((valueInBytes / units.KB).toFixed(2)),
      MB: Number((valueInBytes / units.MB).toFixed(2)),
      GB: Number((valueInBytes / units.GB).toFixed(2)),
    };
    setResults(newResults);
  };

  return (
    <div className="container">
      <h2>Data Converter</h2>
      <input
        type="number"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Enter value"
      />
      <select value={unit} onChange={(e) => setUnit(e.target.value)}>
        {Object.keys(units).map((u) => (
          <option key={u} value={u}>{u}</option>
        ))}
      </select>
      <button onClick={convert}>Convert</button>

      {results.bytes && (
        <div className="results">
          <p><strong>Bytes:</strong> {results.bytes}</p>
          <p><strong>KB:</strong> {results.KB}</p>
          <p><strong>MB:</strong> {results.MB}</p>
          <p><strong>GB:</strong> {results.GB}</p>
        </div>
      )}
    </div>
  );
}

export default App;
