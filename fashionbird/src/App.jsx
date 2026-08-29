import { useState } from "react";
import CustomerPage from "./pages/CustomerPage";
import VendorPage from "./pages/VendorPage";

export default function App() {
  const [mode, setMode] = useState("customer");

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      {mode === "customer" ? (
        <CustomerPage mode={mode} onModeChange={setMode} />
      ) : (
        <VendorPage mode={mode} onModeChange={setMode} />
      )}
      {/* <CustomerPage mode={mode} onModeChange={setMode} /> */}
    </div>
  );
}