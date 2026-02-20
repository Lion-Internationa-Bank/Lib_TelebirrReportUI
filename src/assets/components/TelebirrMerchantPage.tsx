import { useEffect, useMemo, useState } from "react";
import { TelebirrMerchantTx, ApiResponse } from "../../types";
import { parseDateString, formatDateForAPI } from "../../utils";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const TELEBIRR_MERCHANT_API_URL = import.meta.env.VITE_API_URL_TELEBIRR_MERCHANT;

const TelebirrMerchantPage = () => {
  const [rows, setRows] = useState<TelebirrMerchantTx[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [startDate, setStartDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [search, setSearch] = useState<string>("");
  const [clientFilteredRows, setClientFilteredRows] = useState<TelebirrMerchantTx[]>([]);

  const fetchData = async () => {
    if (!startDate || !endDate) {
      setError("Please select both start and end dates");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const formattedStartDate = formatDateForAPI(startDate);
      const formattedEndDate = formatDateForAPI(endDate);
      const url = `${TELEBIRR_MERCHANT_API_URL}?startDate=${formattedStartDate}&endDate=${formattedEndDate}`;
      
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch data");
      const json: ApiResponse<TelebirrMerchantTx> = await res.json();
      if (json.success) {
        setRows(json.data);
        setClientFilteredRows(json.data);
      } else {
        setError(json.message || "Failed to load data");
      }
    } catch (e: any) {
      setError(e.message || "Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Client-side filtering based on search
  useEffect(() => {
    if (!search.trim()) {
      setClientFilteredRows(rows);
      return;
    }

    const lowerSearch = search.toLowerCase().trim();
    const filtered = rows.filter((r) =>
      r.merchantId?.toLowerCase().includes(lowerSearch) ||
      r.merchantName?.toLowerCase().includes(lowerSearch) ||
      r.customerName?.toLowerCase().includes(lowerSearch) ||
      r.accountDebited?.toLowerCase().includes(lowerSearch) ||
      r.branch?.toLowerCase().includes(lowerSearch) ||
      r.amount?.toString().includes(lowerSearch) ||
      r.transactionType?.toLowerCase().includes(lowerSearch) ||
      r.cbsTransactionId?.toLowerCase().includes(lowerSearch) ||
      r.telebirrTransactionId?.toLowerCase().includes(lowerSearch) ||
      r.status?.toLowerCase().includes(lowerSearch) ||
      r.responseMessage?.toLowerCase().includes(lowerSearch) ||
      r.approvedBy?.toLowerCase().includes(lowerSearch)
    );
    setClientFilteredRows(filtered);
  }, [search, rows]);

  const handleExportExcel = () => {
    const exportData = clientFilteredRows.map((r) => ({
      No: r.no,
      Date: new Date(r.date).toLocaleString(),
      "Merchant ID": r.merchantId,
      "Merchant Name": r.merchantName,
      "Customer Name": r.customerName,
      "Account Debited": r.accountDebited,
      Branch: r.branch,
      Amount: r.amount,
      "Transaction Type": r.transactionType,
      "CBS Transaction ID": r.cbsTransactionId,
      "Telebirr Transaction ID": r.telebirrTransactionId,
      "Response Code": r.responseCode,
      "Response Message": r.responseMessage,
      Status: r.status,
      Simulation: r.simulation,
      "Approved By": r.approvedBy,
      "Approved Date": new Date(r.approvedDate).toLocaleString(),
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Telebirr Merchant");
    XLSX.writeFile(workbook, "telebirr_merchant.xlsx");
  };

  const handleExportPdf = () => {
    const doc = new jsPDF("l", "pt", "a4");

    const tableColumn = [
      "No",
      "Date",
      "Merchant ID",
      "Merchant Name",
      "Customer Name",
      "Amount",
      "Transaction Type",
      "Telebirr Tx ID",
      "Status",
    ];

    const tableRows = clientFilteredRows.map((r) => [
      r.no,
      new Date(r.date).toLocaleString(),
      r.merchantId,
      r.merchantName,
      r.customerName,
      r.amount,
      r.transactionType,
      r.telebirrTransactionId,
      r.status,
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 60,
      styles: { fontSize: 8 },
      headStyles: {
        fillColor: [4, 7, 7],
        textColor: [255, 255, 255],
        fontStyle: "bold",
        fontSize: 9,
      },
      margin: { top: 50, left: 20, right: 20 },
    });

    doc.setFontSize(14);
    doc.setTextColor(4, 7, 7);
    doc.text("Anbesa Bank - Telebirr Merchant Report", 40, 40);
    doc.setFontSize(10);
    doc.setTextColor(240, 205, 110);
    doc.text("  LET'S GO FOR IT", 40, 55);
    doc.save("telebirr_merchant.pdf");
  };

  return (
    <div className="bg-white rounded shadow p-4">
      <h2 className="text-lg font-semibold mb-4" style={{ color: '#040707' }}>
        Telebirr Merchant Report Details
      </h2>

      {/* Filters */}
      <div className="flex flex-wrap items-end gap-4 mb-4">
        <div>
          <label className="block text-xs font-medium mb-1" style={{ color: '#040707' }}>Start date</label>
          <input
            type="date"
            className="border rounded px-2 py-1 text-sm"
            style={{ borderColor: '#f0cd6e' }}
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1" style={{ color: '#040707' }}>End date</label>
          <input
            type="date"
            className="border rounded px-2 py-1 text-sm"
            style={{ borderColor: '#f0cd6e' }}
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
        <div>
          <button
            onClick={fetchData}
            disabled={loading}
            className="px-4 py-1 text-white rounded hover:opacity-90 disabled:bg-gray-400 text-sm"
            style={{ backgroundColor: '#040707' }}
          >
            {loading ? "Loading..." : "Fetch Data"}
          </button>
        </div>
        <div className="flex-1 min-w-[180px]">
          <label className="block text-xs font-medium mb-1" style={{ color: '#040707' }}>
            Search in current data
          </label>
          <input
            className="w-full border rounded px-2 py-1 text-sm"
            style={{ borderColor: '#f0cd6e' }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            disabled={loading}
          />
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={handleExportExcel}
            disabled={loading || clientFilteredRows.length === 0}
            className={`px-3 py-1 text-sm text-white rounded ${
              loading || clientFilteredRows.length === 0
                ? 'bg-gray-400 cursor-not-allowed'
                : 'hover:opacity-90'
            }`}
            style={!(loading || clientFilteredRows.length === 0) ? { backgroundColor: '#040707' } : {}}
          >
            Export Excel
          </button>

          <button
            onClick={handleExportPdf}
            disabled={loading || clientFilteredRows.length === 0}
            className={`px-3 py-1 text-sm text-white rounded ${
              loading || clientFilteredRows.length === 0
                ? 'bg-gray-400 cursor-not-allowed'
                : 'hover:opacity-90'
            }`}
            style={!(loading || clientFilteredRows.length === 0) ? { backgroundColor: '#040707' } : {}}
          >
            Export PDF
          </button>
        </div>
      </div>

      {/* Loading / Error / Table */}
      {loading && (
        <p className="text-sm text-center py-8" style={{ color: '#f0cd6e' }}>
          Loading transactions from server...
        </p>
      )}

      {error && (
        <p className="text-sm text-red-600 text-center py-8">{error}</p>
      )}

      {!loading && !error && (
        <div className="overflow-auto border rounded h-screen">
          <table className="min-w-full text-sm divide-y divide-gray-200">
            <thead className="sticky top-0" style={{ backgroundColor: '#040707' }}>
              <tr>
                <th className="px-3 py-2 border text-left text-white">No</th>
                <th className="px-3 py-2 border text-left text-white">Date</th>
                <th className="px-3 py-2 border text-left text-white">Merchant ID</th>
                <th className="px-3 py-2 border text-left text-white">Merchant Name</th>
                <th className="px-3 py-2 border text-left text-white">Customer Name</th>
                <th className="px-3 py-2 border text-left text-white">Account Debited</th>
                <th className="px-3 py-2 border text-left text-white">Branch</th>
                <th className="px-3 py-2 border text-right text-white">Amount</th>
                <th className="px-3 py-2 border text-left text-white">Transaction Type</th>
                <th className="px-3 py-2 border text-left text-white">CBS Tx ID</th>
                <th className="px-3 py-2 border text-left text-white">Telebirr Tx ID</th>
                <th className="px-3 py-2 border text-center text-white">Response Code</th>
                <th className="px-3 py-2 border text-left text-white">Response Message</th>
                <th className="px-3 py-2 border text-center text-white">Status</th>
                <th className="px-3 py-2 border text-center text-white">Simulation</th>
                <th className="px-3 py-2 border text-left text-white">Approved By</th>
                <th className="px-3 py-2 border text-left text-white">Approved Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {clientFilteredRows.map((r) => (
                <tr key={r.no} className="odd:bg-white even:bg-gray-50">
                  <td className="px-3 py-2 border text-center">{r.no}</td>
                  <td className="px-3 py-2 border">{new Date(r.date).toLocaleString()}</td>
                  <td className="px-3 py-2 border">{r.merchantId}</td>
                  <td className="px-3 py-2 border">{r.merchantName}</td>
                  <td className="px-3 py-2 border">{r.customerName}</td>
                  <td className="px-3 py-2 border">{r.accountDebited}</td>
                  <td className="px-3 py-2 border">{r.branch}</td>
                  <td className="px-3 py-2 border text-right">{r.amount}</td>
                  <td className="px-3 py-2 border">{r.transactionType}</td>
                  <td className="px-3 py-2 border">{r.cbsTransactionId}</td>
                  <td className="px-3 py-2 border">{r.telebirrTransactionId}</td>
                  <td className="px-3 py-2 border text-center">{r.responseCode}</td>
                  <td className="px-3 py-2 border">{r.responseMessage}</td>
                  <td className="px-3 py-2 border text-center">{r.status}</td>
                  <td className="px-3 py-2 border text-center">{r.simulation}</td>
                  <td className="px-3 py-2 border">{r.approvedBy}</td>
                  <td className="px-3 py-2 border">{new Date(r.approvedDate).toLocaleString()}</td>
                </tr>
              ))}
              {clientFilteredRows.length === 0 && (
                <tr>
                  <td colSpan={17} className="px-3 py-8 text-center text-gray-500">
                    No records match your filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TelebirrMerchantPage;