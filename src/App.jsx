import { BrowserRouter, Routes, Route } from "react-router-dom";
import BuyPage from "./pages/Buy";
import LearnPage from "./pages/Learn";

function App() {
  return (
    <BrowserRouter>
       <Routes>
         <Route path="/" element={<BuyPage />} />
        <Route path="/learn" element={<LearnPage />} />
      </Routes>
    </BrowserRouter>
  );
}

 

export default App;
