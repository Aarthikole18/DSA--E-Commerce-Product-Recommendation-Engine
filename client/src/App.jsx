import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";

function App() {
  return (
    <BrowserRouter>

      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-slate-950 via-black to-slate-900"></div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:name" element={<ProductDetails />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;