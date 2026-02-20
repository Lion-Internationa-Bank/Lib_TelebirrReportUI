import { useState } from "react";
import TelebirrOutgoingPage from "./TelebirrOutgoingPage";
import TelebirrMerchantPage from "./TelebirrMerchantPage";
import MpesaPage from "./MpesaPage";

interface Props {
  onLogout: () => void;
}

const Dashboard = ({ onLogout }: Props) => {
  const [activeReport, setActiveReport] = useState<"telebirr"  | "telebirr-merchant" | "mpesa" | null>(null);

  const handleOpenTelebirrReport = () => {
    setActiveReport("telebirr");
  };

  const handleOpenTelebirrMerchantReport = () => {
    setActiveReport("telebirr-merchant");
  };

  const handleOpenMpesaReport = () => {
    setActiveReport("mpesa");
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#f5f5f5' }}>
      {/* Top bar with tabs */}
      <div className="flex items-center gap-4 px-6 py-3 shadow flex-wrap" style={{ backgroundColor: '#040707' }}>
        <div className="flex items-center mr-4">
          <h1 className="text-xl font-bold" style={{ color: '#f0cd6e' }}>anbesa bank</h1>
          <span className="ml-2 text-xs" style={{ color: '#f0cd6e', opacity: 0.9 }}>  LET'S GO FOR IT</span>
        </div>
        
        <button
          onClick={handleOpenTelebirrReport}
          className={`px-6 py-2 rounded shadow font-medium transition-colors ${
            activeReport === "telebirr"
              ? "text-white"
              : "bg-white hover:opacity-90"
          }`}
          style={activeReport === "telebirr" ? { backgroundColor: '#f0cd6e', color: '#040707' } : { color: '#040707' }}
        >
          Telebirr Outgoing Report 
        </button>

        <button
          onClick={handleOpenTelebirrMerchantReport}
          className={`px-6 py-2 rounded shadow font-medium transition-colors ${
            activeReport === "telebirr-merchant"
              ? "text-white"
              : "bg-white hover:opacity-90"
          }`}
          style={activeReport === "telebirr-merchant" ? { backgroundColor: '#f0cd6e', color: '#040707' } : { color: '#040707' }}
        >
          Telebirr Merchant Report
        </button>

        <button
          onClick={handleOpenMpesaReport}
          className={`px-6 py-2 rounded shadow font-medium transition-colors ${
            activeReport === "mpesa"
              ? "text-white"
              : "bg-white hover:opacity-90"
          }`}
          style={activeReport === "mpesa" ? { backgroundColor: '#f0cd6e', color: '#040707' } : { color: '#040707' }}
        >
          MPESA Report
        </button>

        <button
          className="ml-auto px-6 py-2 text-white rounded shadow hover:opacity-90 transition-colors"
          style={{ backgroundColor: '#f0cd6e', color: '#040707' }}
          onClick={onLogout}
        >
          LOGOUT
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-4">
        {activeReport === "telebirr" && (
          <TelebirrOutgoingPage key="telebirr" />
        )}
       
        {activeReport === "telebirr-merchant" && (
          <TelebirrMerchantPage key="telebirr-merchant" />
        )}
        {activeReport === "mpesa" && (
          <MpesaPage key="mpesa" />
        )}
        {!activeReport && (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <p className="text-xl mb-2" style={{ color: '#040707' }}>Welcome to Anbesa Bank Reports Dashboard</p>
              <p className="text-sm" style={{ color: '#f0cd6e' }}>  LET'S GO FOR IT</p>
              <p className="text-sm mt-4" style={{ color: '#040707' }}>
                Click on any report above to load the data.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;