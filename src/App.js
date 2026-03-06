import React, { useState } from "react";
import DistanceExercise from "./components/DistanceExercise";
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";

function App() {
  const [selectedExercise, setSelectedExercise] = useState(null);

  const exercises = [
    { name: "Planks", type: "duration" },
    { name: "Running", type: "duration" },
    { name: "Jumping Jacks", type: "repetition" },
    { name: "Push Ups", type: "repetition" },
    { name: "5k Run", type: "distance" }
  ];

  // Function to return to main menu
  const returnToMenu = () => setSelectedExercise(null);

  // Show main menu
  if (!selectedExercise) {
    return (
      <div style={{ padding: "40px" }}>
        <h1>Exercise Menu</h1>
        {exercises.map((exercise, index) => (
          <button
            key={index}
            onClick={() => setSelectedExercise(exercise)}
            style={{ display: "block", margin: "10px 0" }}
          >
            {exercise.name}
          </button>
        ))}
      </div>
    );
  }

  // Show repetition exercise
  if (selectedExercise.type === "repetition") {
    return (
      <RepetitionExercise
        name={selectedExercise.name}
        returnToMenu={returnToMenu}
      />
    );
  }

  // Show duration exercise
  if (selectedExercise.type === "duration") {
    return (
      <DurationExercise
        name={selectedExercise.name}
        returnToMenu={returnToMenu}
      />
    );
  }

  // Show distance exercise (NEW)
  if (selectedExercise.type === "distance") {
    return (
      <DistanceExercise
        name={selectedExercise.name}
        returnToMenu={returnToMenu}
      />
    );
  }
}

export default App;