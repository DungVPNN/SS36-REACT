
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { toggleTheme } from "../redux/themeSlice";

export default function ThemeBox() {
  const mode = useSelector((state: RootState) => state.theme.mode);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div
      style={{
        backgroundColor: mode === "light" ? "#fff" : "#333",
        color: mode === "light" ? "#000" : "#fff",
        height: "200px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: "1px solid #ccc",
        margin: "20px",
      }}
    >
      <button onClick={() => dispatch(toggleTheme())}>
        {mode === "light" ? "Light" : "Dark"}
      </button>
    </div>
  );
}
