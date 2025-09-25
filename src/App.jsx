import {useState} from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100vw",
        height: "100vhs",
      }}>
      <div style={{display: "flex", flexDirection: "column", gap: "20px"}}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
          }}>{`Count is ${count}`}</div>
        <div style={{display: "flex", gap: "20px"}}>
          <button type='button' onClick={() => setCount(count + 1)}>
            Increment
          </button>
          <button type='button' onClick={() => setCount(count - 1)}>
            Decrement
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
