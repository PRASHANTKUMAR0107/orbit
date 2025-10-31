"use client";

import { useEffect, useState } from "react";
import api from "../services/api";
import { Loader2, Edit2, Trash2, RefreshCcw } from "lucide-react";

export default function DataTable({
  endpoint,
  columnsToShow = [],
  canEdit = false,
  canDelete = false,
  onEdit = () => {},
}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await api.get(endpoint);
      setData(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this record?")) return;
    try {
      await api.delete(`${endpoint}/${id}`);
      await fetchData();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete record");
      console.error(err);
    }
  };

  if (loading)
    return (
      <div className="flex items-center justify-center py-10 text-blue-600">
        <Loader2 className="animate-spin mr-2" size={22} />
        Loading data...
      </div>
    );

  if (!data.length)
    return (
      <div className="bg-white text-center py-6 rounded-xl shadow-sm text-gray-600">
        No data found.
      </div>
    );

  const keys = columnsToShow.length ? columnsToShow : Object.keys(data[0]);

  return (
    <div className="bg-white shadow-md rounded-xl p-4 md:p-6 overflow-x-auto border border-gray-100">
      
      <div className="flex justify-end items-center mb-4">
        <button
          onClick={fetchData}
          className="flex items-center gap-2 px-3 py-1 text-sm bg-gray-100 rounded-lg hover:bg-gray-200 transition"
        >
          <RefreshCcw size={16} />
          Refresh
        </button>
      </div>

      {/* Table */}
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-gray-100 text-gray-700">
            {keys.map((k) => (
              <th
                key={k}
                className="border-b border-gray-200 px-4 py-3 text-left font-medium capitalize"
              >
                {k}
              </th>
            ))}
            {(canEdit || canDelete) && (
              <th className="border-b border-gray-200 px-4 py-3 text-left font-medium">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={row._id || i}
              className={`hover:bg-blue-50 transition ${
                i % 2 === 0 ? "bg-white" : "bg-gray-50"
              }`}
            >
              {keys.map((k) => (
                <td key={k} className="border-b border-gray-100 px-4 py-3 text-gray-700">
                  {renderCell(row, k)}
                </td>
              ))}

              {(canEdit || canDelete) && (
                <td className="border-b border-gray-100 px-4 py-3 flex gap-3">
                  {canEdit && (
                    <button
                      onClick={() => onEdit(row)}
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-800 transition"
                    >
                      <Edit2 size={16} />
                      <span className="hidden sm:inline">Edit</span>
                    </button>
                  )}
                  {canDelete && (
                    <button
                      onClick={() => handleDelete(row._id)}
                      className="flex items-center gap-1 text-red-600 hover:text-red-800 transition"
                    >
                      <Trash2 size={16} />
                      <span className="hidden sm:inline">Delete</span>
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function renderCell(row, key) {
  const val = row[key];
  if (Array.isArray(val)) return val.map((x) => x.name || x).join(", ");
  if (typeof val === "object" && val !== null) return val.name || JSON.stringify(val);
  return String(val ?? "");
}
