"use client";

import { useState } from "react";
import ProtectedRoute from "../../../components/ProtectedRoute";
import DataTable from "../../../components/DataTable";
import { useSelector } from "react-redux";
import UserEditor from "../../../components/UserEditor";
import { Plus } from "lucide-react";

export default function UsersPage() {
  const { permissions } = useSelector((s) => s.auth);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showEditor, setShowEditor] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const canCreate = permissions.includes("create:users");
  const canEdit = permissions.includes("edit:users");
  const canDelete = permissions.includes("delete:users");

  return (
    <ProtectedRoute permission="view:users">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-5 rounded-xl shadow-lg">
          <div>
            <h2 className="text-2xl font-semibold">User Management</h2>
            <p className="text-sm text-blue-100">
              Manage accounts, assign roles, and update user permissions.
            </p>
          </div>

          {canCreate && (
            <button
              onClick={() => {
                setSelectedUser(null);
                setShowEditor(true);
              }}
              className="bg-white text-blue-700 font-semibold flex items-center gap-2 px-4 py-2 rounded-md shadow hover:scale-105 transition-transform"
            >
              <Plus size={18} />
              Add User
            </button>
          )}
        </div>



          <DataTable
            key={refreshKey}
            endpoint="/users"
            columnsToShow={["name", "email", "roles"]}
            canEdit={canEdit}
            canDelete={canDelete}
            onEdit={(user) => {
              setSelectedUser(user);
              setShowEditor(true);
            }}
          />

        {showEditor && (
          <UserEditor
            user={selectedUser}
            onClose={() => setShowEditor(false)}
            onSave={() => setRefreshKey((k) => k + 1)}
          />
        )}
      </div>
    </ProtectedRoute>
  );
}
