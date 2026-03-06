import React, { useState } from "react";

function DistanceExercise({ name, returnToMenu }) {
  const [distance, setDistance] = useState("");
  const [history, setHistory] = useState([]);

  const handleAdd = () => {
    if (distance) {
      setHistory([...history, distance]);
      setDistance("");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{name}</h2>
      <input
        type="number"
        placeholder="Enter miles"
        value={distance}
        onChange={(e) => setDistance(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <button onClick={handleAdd}>Add</button>

      <ul style={{ marginTop: "20px" }}>
        {history.map((d, i) => (
          <li key={i}>{d} miles</li>
        ))}
      </ul>

      <button onClick={returnToMenu} style={{ marginTop: "20px" }}>
        Back to Menu
      </button>
    </div>
  );
}

export default DistanceExercise;