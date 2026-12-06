import Home from "./pages/Home/Home";
import { ThemeProvider } from "./theme/ThemeProvider";

function App() {
  return (
    <ThemeProvider>
      <div className="scroll-progress" aria-hidden="true" />
      <Home />
    </ThemeProvider>
  );
}

export default App;