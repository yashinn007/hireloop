"use client";

import { useState } from "react";
import Image from "next/image";
import { Table, AlertDialog, Button } from "@heroui/react";

import { FiShield, FiBriefcase, FiUser, FiAlertTriangle } from "react-icons/fi";
import { updateUserRole } from "@/lib/actions/users";
import toast from "react-hot-toast";

const roleStyles = {
  admin: "bg-purple-500/15 text-purple-400",
  recruiter: "bg-blue-500/15 text-blue-400",
  seeker: "bg-gray-500/15 text-gray-400",
};

const UsersTable = ({ users = [], onAction }) => {
  // Initial status for all users
  const [userStatuses, setUserStatuses] = useState(() =>
    Object.fromEntries(users.map((user) => [user.id, "Active"])),
  );

  // Alert dialog state
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState(null);

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getInitials = (name) => {
    return name
      ?.split(" ")
      .map((word) => word[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case "admin":
        return <FiShield />;
      case "recruiter":
        return <FiBriefcase />;
      default:
        return <FiUser />;
    }
  };

  const getActions = (role) => {
    switch (role) {
      case "admin":
        return ["Make Recruiter", "Make Seeker"];
      case "recruiter":
        return ["Make Admin", "Make Seeker"];
      case "seeker":
        return ["Make Admin", "Make Recruiter"];
      default:
        return [];
    }
  };

  // Change user role
  const handleRoleChange = async (userId, newRole) => {
    try {
      const data = await updateUserRole(userId, newRole);

      if (data) {
        toast("Role Updated");
      }
    } catch (error) {
      toast("Update Failed");
    }
  };

  // Open confirmation dialog
  const handleActions = (user, action) => {
    setSelectedAction({ user, action });
    setIsDialogOpen(true);
  };

  // Update user status
  const handleStatus = (userId, newStatus) => {
    setUserStatuses((prev) => ({
      ...prev,
      [userId]: newStatus,
    }));
  };

  // Confirm selected action
  const confirmAction = async () => {
    if (!selectedAction) return;

    const { user, action } = selectedAction;

    try {
      if (action.startsWith("Make ")) {
        const newRole = action.replace("Make ", "").toLowerCase();

        await handleRoleChange(user.id, newRole);
      } else {
        // Handle suspend / activate separately
        await handleStatusChange(user.id, action);
      }
    } finally {
      setIsDialogOpen(false);
      setSelectedAction(null);
    }
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setSelectedAction(null);
  };

  const isSuspending = selectedAction?.action === "Suspend";

  const dialogTitle = isSuspending
    ? "Suspend User?"
    : selectedAction?.action === "Activate"
      ? "Activate User?"
      : "Change User Role?";

  const dialogDescription = isSuspending
    ? `Are you sure you want to suspend ${selectedAction?.user.name}?`
    : selectedAction?.action === "Activate"
      ? `Are you sure you want to activate ${selectedAction?.user.name}?`
      : `Are you sure you want to ${selectedAction?.action} for ${selectedAction?.user.name}?`;

  return (
    <>
      <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#1c1c1c]">
        {/* Table Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 className="text-lg font-semibold text-white">
            User Management ({users.length})
          </h2>
        </div>

        {/* HeroUI v3 Table */}
        <Table variant="secondary" className="w-full">
          <Table.ScrollContainer className="w-full overflow-x-auto">
            <Table.Content
              aria-label="User management table"
              className="min-w-225 text-sm"
            >
              <Table.Header className="bg-[#222222] text-gray-400">
                <Table.Column isRowHeader className="px-5 py-4">
                  User Name
                </Table.Column>

                <Table.Column className="px-5 py-4">Email Address</Table.Column>

                <Table.Column className="px-5 py-4">Role</Table.Column>

                <Table.Column className="px-5 py-4">Join Date</Table.Column>

                <Table.Column className="px-5 py-4">Status</Table.Column>

                <Table.Column className="px-5 py-4 text-right">
                  Actions
                </Table.Column>
              </Table.Header>

              <Table.Body
                items={users}
                renderEmptyState={() => (
                  <div className="py-12 text-center text-gray-500">
                    No users found.
                  </div>
                )}
              >
                {(user) => {
                  const status = userStatuses[user.id] || "Active";

                  return (
                    <Table.Row
                      key={user.id}
                      id={user.id}
                      className="border-b border-white/5 hover:bg-white/3"
                    >
                      {/* User Name */}
                      <Table.Cell className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#343434] text-xs font-semibold text-gray-300">
                            {user.image ? (
                              <Image
                                src={user.image}
                                alt={user.name}
                                fill
                                sizes="36px"
                                className="object-cover"
                              />
                            ) : (
                              getInitials(user.name)
                            )}
                          </div>

                          <span className="whitespace-nowrap font-medium text-gray-200">
                            {user.name}
                          </span>
                        </div>
                      </Table.Cell>

                      {/* Email */}
                      <Table.Cell className="px-5 py-4 text-gray-400">
                        {user.email}
                      </Table.Cell>

                      {/* Role */}
                      <Table.Cell className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium capitalize ${
                            roleStyles[user.role] ||
                            "bg-gray-500/15 text-gray-400"
                          }`}
                        >
                          {getRoleIcon(user.role)}
                          {user.role}
                        </span>
                      </Table.Cell>

                      {/* Join Date */}
                      <Table.Cell className="whitespace-nowrap px-5 py-4 text-gray-400">
                        {formatDate(user.createdAt)}
                      </Table.Cell>

                      {/* Status */}
                      <Table.Cell className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                            status === "Active"
                              ? "bg-emerald-500/10 text-emerald-400"
                              : "bg-rose-500/10 text-rose-400"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              status === "Active"
                                ? "bg-emerald-400"
                                : "bg-rose-400"
                            }`}
                          />
                          {status}
                        </span>
                      </Table.Cell>

                      {/* Actions */}
                      <Table.Cell className="px-5 py-4">
                        <div className="flex items-center justify-end gap-3 whitespace-nowrap">
                          {getActions(user.role).map((action) => (
                            <button
                              key={action}
                              type="button"
                              onClick={() => handleActions(user, action)}
                              className="text-xs font-medium text-gray-400 transition hover:text-white"
                            >
                              {action}
                            </button>
                          ))}

                          <button
                            type="button"
                            onClick={() =>
                              handleActions(
                                user,
                                status === "Active" ? "Suspend" : "Activate",
                              )
                            }
                            className={`text-xs font-medium transition ${
                              status === "Active"
                                ? "text-rose-500 hover:text-rose-400"
                                : "text-emerald-400 hover:text-emerald-300"
                            }`}
                          >
                            {status === "Active" ? "Suspend" : "Activate"}
                          </button>
                        </div>
                      </Table.Cell>
                    </Table.Row>
                  );
                }}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      </div>

      {/* Confirmation Alert Dialog */}
      <AlertDialog>
        <AlertDialog.Backdrop
          isOpen={isDialogOpen}
          onOpenChange={setIsDialogOpen}
          variant="opaque"
          className="bg-black/70 backdrop-blur-sm"
        >
          <AlertDialog.Container size="sm" placement="center">
            <AlertDialog.Dialog>
              <AlertDialog.Header>
                <AlertDialog.Icon status="danger">
                  <FiAlertTriangle />
                </AlertDialog.Icon>

                <AlertDialog.Heading className="text-white">
                  {dialogTitle}
                </AlertDialog.Heading>
              </AlertDialog.Header>

              <AlertDialog.Body className="text-gray-400">
                {dialogDescription}
                <p className="mt-2 text-xs text-gray-500">
                  This action will be applied after confirmation.
                </p>
              </AlertDialog.Body>

              <AlertDialog.Footer>
                <Button
                  slot="close"
                  onPress={closeDialog}
                  className="rounded-lg border border-white/10 px-4 py-2 text-gray-300"
                >
                  Cancel
                </Button>

                <Button
                  onPress={confirmAction}
                  className={`rounded-lg px-4 py-2 text-white ${
                    isSuspending
                      ? "bg-rose-600 hover:bg-rose-700"
                      : "bg-emerald-600 hover:bg-emerald-700"
                  }`}
                >
                  Confirm
                </Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
      </AlertDialog>
    </>
  );
};

export default UsersTable;
