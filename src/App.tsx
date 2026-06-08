import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Toast } from "./components/modals/Toast";

import "./styles/App.css";
import { Account } from "./pages/Account";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/account" element={<Account />} />
      </Routes>
      <Toast />
      <Footer />
    </BrowserRouter>
  );
}

export default App;
