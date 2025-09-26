// src/components/ViewMode.tsx
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { toggleMode } from "../redux/viewSlice";

export default function ViewMode() {
  const mode = useSelector((state: RootState) => state.view.mode);
  const dispatch = useDispatch();

  const data = [1, 2, 3, 4];

  return (
    <div style={{ textAlign: "center", marginTop: 20 }}>
      <button
        onClick={() => dispatch(toggleMode())}
        style={{ marginBottom: 20, padding: "6px 12px" }}
      >
        {mode === "list" ? "List mode" : "Grid mode"}
      </button>

      <div
        style={{
          display: "flex",
          flexDirection: mode === "list" ? "column" : "row",
          gap: "10px",
          justifyContent: "center",
        }}
      >
        {data.map((item) => (
          <div
            key={item}
            style={{
              background: "red",
              color: "white",
              padding: "20px",
              width: mode === "list" ? "200px" : "60px",
              textAlign: "center",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
