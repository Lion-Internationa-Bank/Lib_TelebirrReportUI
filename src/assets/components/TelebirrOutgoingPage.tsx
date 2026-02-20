import { useEffect, useMemo, useState } from "react";
import { TelebirrTx, ApiResponse } from "../../types";
import { formatDateForAPI } from "../../utils";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const TELEBIRR_API_URL = import.meta.env.VITE_API_URL_TELEBIRR;

const TelebirrOutgoingPage = () => {
  const [rows, setRows] = useState<TelebirrTx[]>([]);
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
  const [clientFilteredRows, setClientFilteredRows] = useState<TelebirrTx[]>([]);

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
      const url = `${TELEBIRR_API_URL}?startDate=${formattedStartDate}&endDate=${formattedEndDate}`;
      
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch data");
      const json: ApiResponse<TelebirrTx> = await res.json();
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
      r.phone?.toLowerCase().includes(lowerSearch) ||
      r.amount?.toString().includes(lowerSearch) ||
      r.senderAccountNumber?.toLowerCase().includes(lowerSearch) ||
      r.telebirrTransactionId?.toLowerCase().includes(lowerSearch) ||
      r.eventNumber?.toLowerCase().includes(lowerSearch) ||
      (r.customerName && r.customerName.toLowerCase().includes(lowerSearch)) ||
      (r.branch && r.branch.toLowerCase().includes(lowerSearch)) ||
      r.transferStatus?.toLowerCase().includes(lowerSearch) ||
      r.telebirrStatus?.toLowerCase().includes(lowerSearch)
    );
    setClientFilteredRows(filtered);
  }, [search, rows]);

  const handleExportExcel = () => {
    const exportData = clientFilteredRows.map((r) => ({
      No: r.no,
      Date: r.date,
      "Sender Account Number": r.senderAccountNumber,
      Branch: r.branch?.trim() || "",
      Amount: r.amount,
      Phone: r.phone,
      "Customer Name": r.customerName?.trim() || "",
      "Telebirr Transaction Id": r.telebirrTransactionId,
      "Event Number": r.eventNumber,
      "Transfer Status": r.transferStatus,
      "Telebirr Status": r.telebirrStatus,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    worksheet["!cols"] = [
      { wch: 6 },   // No
      { wch: 22 },  // Date
      { wch: 20 },  // Sender Account
      { wch: 15 },  // Branch
      { wch: 12 },  // Amount
      { wch: 16 },  // Phone
      { wch: 30 },  // Customer Name
      { wch: 28 },  // Telebirr Tx Id
      { wch: 36 },  // Event Number
      { wch: 18 },  // Transfer Status
      { wch: 18 },  // Telebirr Status
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Telebirr Outgoing");
    XLSX.writeFile(workbook, "telebirr_outgoing.xlsx");
  };

  // PDF export - excludes Branch and Customer Name to fit comfortably on A4 landscape
  const handleExportPdf = () => {
    const doc = new jsPDF("l", "pt", "a4");

    const tableColumn = [
      "No",
      "Date",
      "Sender Account Number",
      "Amount",
      "Phone",
      "Telebirr Transaction Id",
      "Event Number",
      "Transfer Status",
      "Telebirr Status",
    ];

    const tableRows = clientFilteredRows.map((r) => [
      r.no,
      r.date,
      r.senderAccountNumber,
      r.amount,
      r.phone,
      r.telebirrTransactionId,
      r.eventNumber,
      r.transferStatus,
      r.telebirrStatus,
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 60,
      styles: { fontSize: 9 },
      headStyles: {
        fillColor: [4, 7, 7],
        textColor: [255, 255, 255],
        fontStyle: "bold",
        fontSize: 10,
      },
      margin: { top: 50, left: 20, right: 20 },
    });

    doc.setFontSize(14);
    doc.setTextColor(4, 7, 7);
    doc.text("Anbesa Bank - Telebirr Outgoing Report", 40, 40);
    doc.setFontSize(10);
    doc.setTextColor(240, 205, 110);
    doc.text("  LET'S GO FOR IT", 40, 55);
    doc.save("telebirr_outgoing.pdf");
  };

  return (
    <div className="bg-white rounded shadow p-4">
      <h2 className="text-lg font-semibold mb-4" style={{ color: '#040707' }}>
        Outgoing Telebirr Report - Details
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
            Search (phone, account, tx id, event, name, branch…)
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
                <th className="px-3 py-2 border text-left text-white">Sender Account Number</th>
                <th className="px-3 py-2 border text-left text-white">Branch</th>
                <th className="px-3 py-2 border text-right text-white">Amount</th>
                <th className="px-3 py-2 border text-left text-white">Phone</th>
                <th className="px-3 py-2 border text-left text-white">Customer Name</th>
                <th className="px-3 py-2 border text-left text-white">Telebirr Transaction Id</th>
                <th className="px-3 py-2 border text-left text-white">Event Number</th>
                <th className="px-3 py-2 border text-center text-white">Transfer Status</th>
                <th className="px-3 py-2 border text-center text-white">Telebirr Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {clientFilteredRows.map((r) => (
                <tr key={r.no} className="odd:bg-white even:bg-gray-50">
                  <td className="px-3 py-2 border text-center">{r.no}</td>
                  <td className="px-3 py-2 border">{r.date}</td>
                  <td className="px-3 py-2 border">{r.senderAccountNumber}</td>
                  <td className="px-3 py-2 border">{r.branch?.trim() || "-"}</td>
                  <td className="px-3 py-2 border text-right">{r.amount}</td>
                  <td className="px-3 py-2 border">{r.phone}</td>
                  <td className="px-3 py-2 border">{r.customerName?.trim() || "-"}</td>
                  <td className="px-3 py-2 border">{r.telebirrTransactionId}</td>
                  <td className="px-3 py-2 border">{r.eventNumber}</td>
                  <td className="px-3 py-2 border text-center">{r.transferStatus}</td>
                  <td className="px-3 py-2 border text-center">{r.telebirrStatus}</td>
                </tr>
              ))}
              {clientFilteredRows.length === 0 && (
                <tr>
                  <td colSpan={11} className="px-3 py-8 text-center text-gray-500">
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

export default TelebirrOutgoingPage;