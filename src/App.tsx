import Counter from "./assets/components/Counter";
import RandomList from "./assets/components/RandomList";
import ThemeBox from "./assets/components/ThemeBox";
import ViewMode from "./assets/components/ViewMode";
import Sidebar from "./assets/components/Sidebar";
import LanguageSwitcher from "./assets/components/LanguageSwitcher";
function App() {
  return (
    <div>
      <Counter />
      <RandomList />
      <ThemeBox />
      <ViewMode />
      <Sidebar />
      <LanguageSwitcher/>
    </div>
  );
}

export default App;
