import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Toast } from "./components/modals/Toast";
import { Folder } from "./pages/Folder";

import "./styles/App.css";
import { Account } from "./pages/Account";
import { NewFolder } from "./components/modals/NewFolder";
import { ConfirmBox } from "./components/modals/ConfirmBox";
import { FileMeta } from "./components/modals/FileMeta";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/account" element={<Account />} />
        <Route path="/folder/:folderId" element={<Folder />} />
      </Routes>
      <Toast />
      <NewFolder />
      <ConfirmBox />
      <FileMeta />
      <Footer />
    </BrowserRouter>
  );
}

export default App;

//todo logout
