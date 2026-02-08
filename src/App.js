import { useState } from "react";
import "./App.css";

export default function App() {
  return (
    <div>
      <TipCalculator />
    </div>
  );
}

function TipCalculator() {
  const [bill, setBill] = useState("");
  const [percentage, setPercentage] = useState(0);
  const [percentageFriend, setPercentageFriend] = useState(0);

  function reset() {
    setBill("");
    setPercentage(0);
    setPercentageFriend(0);
  }

  return (
    <div>
      <Bill bill={bill} onSet={setBill} />

      <Percentage percentage={percentage} onSelect={setPercentage}>
        <label>How did you like the service</label>
      </Percentage>
      <Percentage percentage={percentageFriend} onSelect={setPercentageFriend}>
        <label>How did your friend like the service</label>
      </Percentage>

      {bill && <Output bill={bill} tip1={percentage} tip2={percentageFriend} />}
      {bill && <Reset reset={reset} />}
    </div>
  );
}

function Bill({ bill, onSet }) {
  return (
    <div>
      <label>How much was the bill?</label>
      <input
        type="number"
        placeholder="Bill value"
        value={bill}
        onChange={(e) => onSet(+e.target.value)}
      />
    </div>
  );
}

function Percentage({ percentage, onSelect, children }) {
  return (
    <div>
      {children}
      <select value={percentage} onChange={(e) => onSelect(+e.target.value)}>
        <option value="0">Dissatisfied (0%)</option>
        <option value="5">It was okay (5%)</option>
        <option value="10">It was good (10%)</option>
        <option value="20">Absolutely amazing (20%)</option>
      </select>
    </div>
  );
}

function Output({ bill, tip1, tip2 }) {
  const tip = (tip1 * bill + tip2 * bill) / 2 / 100;
  const total = bill + tip;

  return (
    <div style={{ marginTop: "2rem" }}>
      <strong>
        You pay ${total.toFixed(2)} (${bill.toFixed(2)} + ${tip.toFixed(2)} tip)
      </strong>
    </div>
  );
}

function Reset({ reset }) {
  return (
    <button style={{ marginTop: "2rem" }} onClick={reset}>
      Reset
    </button>
  );
}
