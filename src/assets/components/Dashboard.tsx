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
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Top bar with tabs */}
      <div className="flex items-center gap-4 bg-gray-200 px-6 py-3 shadow flex-wrap">
        <button
          onClick={handleOpenTelebirrReport}
          className={`px-6 py-2 rounded shadow font-medium transition-colors ${
            activeReport === "telebirr"
              ? "bg-blue-900 text-white"
              : "bg-white text-blue-900 hover:bg-blue-50"
          }`}
        >
          DBS Telebirr Outgoing Report 
        </button>

  

        <button
          onClick={handleOpenTelebirrMerchantReport}
          className={`px-6 py-2 rounded shadow font-medium transition-colors ${
            activeReport === "telebirr-merchant"
              ? "bg-blue-900 text-white"
              : "bg-white text-blue-900 hover:bg-blue-50"
          }`}
        >
          Telebirr Merchant Report
        </button>

        <button
          onClick={handleOpenMpesaReport}
          className={`px-6 py-2 rounded shadow font-medium transition-colors ${
            activeReport === "mpesa"
              ? "bg-blue-900 text-white"
              : "bg-white text-blue-900 hover:bg-blue-50"
          }`}
        >
          MPESA Report
        </button>

        <button
          className="ml-auto px-6 py-2 bg-red-600 text-white rounded shadow hover:bg-red-700 transition-colors"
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
              <p className="text-xl mb-2">Welcome to DBS Reports Dashboard</p>
              <p className="text-sm">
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