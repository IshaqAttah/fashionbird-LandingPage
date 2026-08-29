import { useState } from "react";
import CustomerPage from "./pages/CustomerPage";
import VendorPage from "./pages/VendorPage";

export default function App() {
  const [mode, setMode] = useState("shopper");

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      {/* {mode === "shopper" ? (
        <CustomerPage mode={mode} onModeChange={setMode} />
      ) : (
        <VendorPage mode={mode} onModeChange={setMode} />
      )} */}

      <h1>Hello World!!!</h1>
      <CustomerPage mode={mode} onModeChange={setMode} />
    </div>
  );
}