import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <br />
      <h4>Count:{count}</h4>
      <br />
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <br />
      <br />
      <button onClick={() => setCount(0)}>Reset</button>
    </>
  );
}

export default App;
