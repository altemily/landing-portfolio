import Home from "./pages/Home/Home";
import { RouterProvider } from "./router/RouterProvider";
import { ThemeProvider } from "./theme/ThemeProvider";

function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <div className="scroll-progress" aria-hidden="true" />
        <Home />
      </RouterProvider>
    </ThemeProvider>
  );
}

export default App;
