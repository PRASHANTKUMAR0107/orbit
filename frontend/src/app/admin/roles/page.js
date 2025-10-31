"use client";

import { useState } from "react";
import ProtectedRoute from "../../../components/ProtectedRoute";
import DataTable from "../../../components/DataTable";
import RoleEditor from "../../../components/RoleEditor";
import { useSelector } from "react-redux";
import api from "../../../services/api";

export default function RolesPage() {
  const { permissions } = useSelector((s) => s.auth);
  const [selectedRole, setSelectedRole] = useState(null);
  const [showEditor, setShowEditor] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const canCreate = permissions.includes("create:roles");
  const canEdit = permissions.includes("edit:roles");
  const canDelete = permissions.includes("delete:roles");

  const handleDelete = async (role) => {
    if (role.name === "Admin") {
      alert("The Admin role cannot be deleted!");
      return;
    }

    if (!confirm(`Delete role "${role.name}"?`)) return;
    try {
      await api.delete(`/roles/${role._id}`);
      alert("Role deleted successfully !!");
      setRefreshKey((k) => k + 1);
    } catch (err) {
      console.error(err);
      alert("Error deleting role");
    }
  };

  return (
    <ProtectedRoute permission="view:roles">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-5 rounded-xl shadow-lg">
          <div>
            <h2 className="text-2xl font-semibold">Roles Management</h2>
            <p className="text-sm text-blue-100">
              Manage access levels and permissions for your system users.
            </p>
          </div>

          {canCreate && (
            <button
              onClick={() => {
                setSelectedRole(null);
                setShowEditor(true);
              }}
              className="bg-white text-blue-700 font-semibold px-4 py-2 rounded-md shadow hover:scale-105 transition-transform"
            >
              + Add Role
            </button>
          )}
        </div>



          <DataTable
            key={refreshKey}
            endpoint="/roles"
            columnsToShow={["name", "permissions"]}
            canEdit={canEdit}
            canDelete={canDelete}
            onEdit={(role) => {
              if (role.name === "Admin") {
                alert("The Admin role cannot be edited!");
                return;
              }
              setSelectedRole(role);
              setShowEditor(true);
            }}
            onDelete={handleDelete}
          />

        {showEditor && (
          <RoleEditor
            role={selectedRole}
            onClose={() => setShowEditor(false)}
            onSave={() => setRefreshKey((k) => k + 1)}
          />
        )}
      </div>
    </ProtectedRoute>
  );
}
