import React, { Suspense, lazy, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

// ✅ hooks and slices = normal imports
// import { increment } from "remoteApp/CounterSlice";
// import { useSharedState } from "remoteApp/MyProvider";

// ✅ components = lazy
const Button = lazy(() =>
  import("remoteApp/Button").then((m) => ({ default: m.Button }))
);

function App() {
  const [count1, setCount] = useState(0);

  // hook works normally (not lazy)
  const { count, increment1 } = useSharedState();

  const countX = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <Suspense fallback={<div>Loading remote...</div>}>
      <h1>{countX}</h1>
      <button onClick={() => dispatch(increment())}>
        increment using redux
      </button>

      <p>this is on the host</p>

      <h1>{count} sdf</h1>
      <button onClick={increment1}>increment</button>

      {/* Remote button lazy loaded */}
      <Button />
    </Suspense>
  );
}

export default App;
