import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { generateRandom } from "../redux/randomSlice";

export default function RandomList() {
  // state.random đã đúng kiểu RandomState { numbers: number[] }
  const numbers = useSelector((state: RootState) => state.random.numbers);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>List number: [{numbers.join(", ")}]</h2>
      <button onClick={() => dispatch(generateRandom())}>
        Random number
      </button>
    </div>
  );
}

