import React, { useState, useEffect } from "react";

function App() {

  const vibes = ["😊","😎","😢","😡","🤩","😴"];

  const [selectedVibe, setSelectedVibe] = useState(null);
  const [date, setDate] = useState("");

  useEffect(() => {

    const storedVibe = localStorage.getItem("vibe");
    const storedDate = localStorage.getItem("date");
    const today = new Date().toDateString();

    if (storedVibe && storedDate === today) {
      setSelectedVibe(storedVibe);
      setDate(storedDate);
    }

  }, []);

  const selectVibe = (vibe) => {

    const today = new Date().toDateString();

    setSelectedVibe(vibe);
    setDate(today);

    localStorage.setItem("vibe", vibe);
    localStorage.setItem("date", today);

  };

  const resetVibe = () => {

    localStorage.removeItem("vibe");
    localStorage.removeItem("date");

    setSelectedVibe(null);
    setDate("");

  };

  return (
    <div style={{textAlign:"center", marginTop:"50px"}}>

      <h1>Select Your Vibe Today</h1>

      <div style={{fontSize:"40px"}}>

        {vibes.map((vibe,index) => (
          <span
            key={index}
            style={{
              margin:"10px",
              cursor:"pointer",
              border: selectedVibe === vibe ? "3px solid blue" : "none",
              padding:"10px",
              borderRadius:"10px"
            }}
            onClick={() => selectVibe(vibe)}
          >
            {vibe}
          </span>
        ))}

      </div>

      <div style={{marginTop:"30px"}}>

        {selectedVibe ? (
          <p>
            Your vibe today is {selectedVibe} (Selected on {date})
          </p>
        ) : (
          <p>No vibe selected yet for today</p>
        )}

      </div>

      <button onClick={resetVibe} style={{marginTop:"20px"}}>
        Reset Vibe
      </button>

    </div>
  );
}

export default App;