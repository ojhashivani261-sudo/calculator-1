
import React, { useState } from "react";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [operator, setOperator] = useState("+");
  const [result, setResult] = useState("");

  const calculate = async () => {
    const response = await fetch("http://localhost:5000/calculate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        num1: Number(num1),
        num2: Number(num2),
        operator
      })
    });

    const data = await response.json();
    setResult(data.result);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>React Calculator</h2>
      <input type="number" placeholder="Number 1" value={num1} onChange={e => setNum1(e.target.value)} />
      <select onChange={e => setOperator(e.target.value)}>
        <option>+</option>
        <option>-</option>
        <option>*</option>
        <option>/</option>
      </select>
      <input type="number" placeholder="Number 2" value={num2} onChange={e => setNum2(e.target.value)} />
      <br /><br />
      <button onClick={calculate}>Calculate</button>
      <h3>Result: {result}</h3>
    </div>
  );
}

export default App;
