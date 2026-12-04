"use client";

import { Table } from "@heroui/react";
import { FiCheck, FiX } from "react-icons/fi";
import Image from "next/image";
import { updateCompany } from "@/lib/actions/companies";
import toast from "react-hot-toast";

const CompaniesTable = ({ companies = [] }) => {
  // Format submitted date
  const formatDate = (date) => {
    const value = date?.$date || date;

    if (!value) return "N/A";

    return new Date(value).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  // Update status
  const handleStatusChange = async (id, status) => {
    const result = await updateCompany(id, { status: status });
    if (result.modifiedCount > 0) {
      toast(
        `${status === "Approved" ? "Company Approved" : "Company Rejected"}`,
      );
    }
  };

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "approved":
        return "bg-emerald-500/10 text-emerald-500";

      case "rejected":
        return "bg-red-500/10 text-red-500";

      default:
        return "bg-amber-500/10 text-amber-500";
    }
  };

  return (
    <div className="w-full overflow-hidden rounded-xl border border-default-200">
      <Table>
        <Table.ScrollContainer>
          <Table.Content
            aria-label="Companies management table"
            className="min-w-227.5"
          >
            <Table.Header className="bg-default-100">
              <Table.Column isRowHeader className="px-5 py-4">
                Company Name
              </Table.Column>

              <Table.Column className="px-5 py-4">Recruiter ID</Table.Column>

              <Table.Column className="px-5 py-4">Industry</Table.Column>

              <Table.Column className="px-5 py-4">Status</Table.Column>

              <Table.Column className="px-5 py-4">Date Submitted</Table.Column>

              <Table.Column className="px-5 py-4 text-center">
                Actions
              </Table.Column>
            </Table.Header>

            <Table.Body
              items={companies}
              renderEmptyState={() => (
                <div className="py-10 text-center text-default-500">
                  No companies found.
                </div>
              )}
            >
              {(company) => {
                const id = company._id?.$oid || company._id;

                return (
                  <Table.Row
                    key={id}
                    id={id}
                    className="border-b border-default-200 hover:bg-default-100/50"
                  >
                    {/* Company */}
                    <Table.Cell className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-default-200">
                          {company.logo && (
                            <Image
                              src={company.logo}
                              alt={company.name}
                              fill
                              sizes="40px"
                              className="object-cover"
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                              }}
                            />
                          )}
                        </div>

                        <div>
                          <p className="text-sm font-medium">{company.name}</p>
                          <p className="text-xs text-default-500">
                            {company.location}
                          </p>
                        </div>
                      </div>
                    </Table.Cell>

                    {/* Recruiter ID */}
                    <Table.Cell className="px-5 py-4">
                      <span className="text-sm text-default-500">
                        {company.recruiterId}
                      </span>
                    </Table.Cell>

                    {/* Industry */}
                    <Table.Cell className="px-5 py-4">
                      <span className="rounded-full bg-default-100 px-3 py-1 text-xs">
                        {company.industry}
                      </span>
                    </Table.Cell>

                    {/* Status */}
                    <Table.Cell className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium capitalize ${getStatusStyle(company.status)}`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        {company.status || "Pending"}
                      </span>
                    </Table.Cell>

                    {/* Date */}
                    <Table.Cell className="px-5 py-4">
                      <span className="text-sm text-default-500">
                        {formatDate(company.createdAt)}
                      </span>
                    </Table.Cell>

                    {/* Actions */}
                    <Table.Cell className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        {company.status?.toLowerCase() !== "approved" && (
                          <button
                            onClick={() => handleStatusChange(id, "Approved")}
                            className="flex items-center gap-1 rounded-md bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-500 transition hover:bg-emerald-500/20"
                          >
                            <FiCheck size={14} />
                            Approve
                          </button>
                        )}

                        {company.status?.toLowerCase() !== "rejected" && (
                          <button
                            onClick={() => handleStatusChange(id, "Rejected")}
                            className="flex items-center gap-1 rounded-md bg-red-500/10 px-3 py-2 text-xs font-medium text-red-500 transition hover:bg-red-500/20"
                          >
                            <FiX size={14} />
                            Reject
                          </button>
                        )}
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
  );
};

export default CompaniesTable;
