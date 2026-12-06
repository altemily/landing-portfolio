import { useEffect } from "react";
import { getProductCaseByPath } from "./data/cases";
import Home from "./pages/Home/Home";
import ProductCasePage from "./pages/ProductCase/ProductCasePage";
import { RouterProvider, useRouter } from "./router/RouterProvider";
import { ThemeProvider } from "./theme/ThemeProvider";

function AppRoutes() {
  const { route, navigate } = useRouter();
  const productCase = getProductCaseByPath(route);

  useEffect(() => {
    if (route !== "/" && !productCase) {
      navigate("/", { replace: true });
    }
  }, [route, productCase, navigate]);

  return productCase ? <ProductCasePage productCase={productCase} /> : <Home />;
}

function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <div className="scroll-progress" aria-hidden="true" />
        <AppRoutes />
      </RouterProvider>
    </ThemeProvider>
  );
}

export default App;
