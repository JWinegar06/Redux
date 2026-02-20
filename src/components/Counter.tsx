import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../state/store";
import {
  decrement,
  increment,
  incrementByAmount,
  incrementAsync,
} from "../state/counter/counterSlice";

const Counter = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div>
      <h2>{count}</h2>
      <br/>
      <div>
        <button onClick={() => dispatch(incrementAsync(-10))}>
          Decrement -10
        </button>
        <button onClick={() => dispatch(incrementAsync(10))}>
          Increment +10
        </button>
        <br/>
        <br/>
        <button onClick={() => dispatch(decrement())}>Decrement</button>
        <button onClick={() => dispatch(increment())}>Increment</button>
      </div>
    </div>
  );
};

export default Counter;
