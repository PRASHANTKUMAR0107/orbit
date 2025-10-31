"use client";

import { useState } from "react";
import ProtectedRoute from "../../../components/ProtectedRoute";
import DataTable from "../../../components/DataTable";
import PermissionEditor from "../../../components/PermissionEditor";
import { useSelector } from "react-redux";
import api from "../../../services/api";

export default function PermissionsPage() {
  const { permissions } = useSelector((s) => s.auth);
  const [selectedPerm, setSelectedPerm] = useState(null);
  const [showEditor, setShowEditor] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const canCreate = permissions.includes("create:permissions");
  const canEdit = permissions.includes("edit:permissions");
  const canDelete = permissions.includes("delete:permissions");

  const handleDelete = async (perm) => {
    if (perm.name.startsWith("view:") || perm.name.startsWith("create:")) {
      alert(`Permission "${perm.name}" cannot be deleted!`);
      return;
    }

    if (!confirm(`Delete permission "${perm.name}"?`)) return;

    try {
      await api.delete(`/permissions/${perm._id}`);
      alert("Permission deleted successfully ✅");
      setRefreshKey((k) => k + 1);
    } catch (err) {
      console.error(err);
      alert("Error deleting permission");
    }
  };

  return (
    <ProtectedRoute permission="view:permissions">
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-5 rounded-xl shadow-lg">
          <div>
            <h2 className="text-2xl font-semibold">Permissions Management</h2>
            <p className="text-sm text-indigo-100">
              Manage and control feature access across your entire application.
            </p>
          </div>

          {canCreate && (
            <button
              onClick={() => {
                setSelectedPerm(null);
                setShowEditor(true);
              }}
              className="bg-white text-indigo-700 font-semibold px-4 py-2 rounded-md shadow hover:scale-105 transition-transform"
            >
              + Add Permission
            </button>
          )}
        </div>

        {/* Permissions Table */}
        <DataTable
          key={refreshKey}
          endpoint="/permissions"
          columnsToShow={["name", "description"]}
          canEdit={canEdit}
          canDelete={canDelete}
          onEdit={(perm) => {
            setSelectedPerm(perm);
            setShowEditor(true);
          }}
          onDelete={handleDelete}
        />

        {/* Modal */}
        {showEditor && (
          <PermissionEditor
            permission={selectedPerm}
            onClose={() => setShowEditor(false)}
            onSave={() => setRefreshKey((k) => k + 1)}
          />
        )}
      </div>
    </ProtectedRoute>
  );
}
