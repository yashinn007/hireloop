"use client";

import { Button } from "@heroui/react";
import { FiEye, FiEdit, FiTrash2 } from "react-icons/fi";

const JobsTable = ({ jobs = [] }) => {
  const handleDetails = (jobId) => {
    console.log("See details:", jobId);
  };

  const handleEdit = (jobId) => {
    console.log("Edit:", jobId);
  };

  const handleDelete = (jobId) => {
    console.log("Delete:", jobId);
  };

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-white/10">
      <table className="w-full min-w-[850px] text-left text-sm">
        {/* Table Header */}
        <thead className="bg-white/5 text-gray-400">
          <tr>
            <th className="px-5 py-4 font-medium">Job Title</th>
            <th className="px-5 py-4 font-medium">Category</th>
            <th className="px-5 py-4 font-medium">Status</th>
            <th className="px-5 py-4 font-medium">Visibility</th>
            <th className="px-5 py-4 font-medium">Deadline</th>
            <th className="px-5 py-4 font-medium">Action</th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody className="divide-y divide-white/10">
          {jobs.length > 0 ? (
            jobs.map((job) => (
              <tr key={job._id} className="transition-colors hover:bg-white/5">
                {/* Job Title */}
                <td className="px-5 py-4">
                  <p className="font-medium text-white">{job.title}</p>
                </td>

                {/* Category */}
                <td className="px-5 py-4 text-gray-400">{job.category}</td>

                {/* Status */}
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      job.status === "active"
                        ? "bg-green-500/10 text-green-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {job.status}
                  </span>
                </td>

                {/* Visibility */}
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      job.isPublic
                        ? "bg-blue-500/10 text-blue-400"
                        : "bg-gray-500/10 text-gray-400"
                    }`}
                  >
                    {job.isPublic ? "Public" : "Private"}
                  </span>
                </td>

                {/* Deadline */}
                <td className="px-5 py-4 text-gray-400">
                  {new Date(job.deadline).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </td>

                {/* Actions */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <Button
                      isIconOnly
                      size="sm"
                      variant="tertiary"
                      aria-label="See details"
                      onPress={() => handleDetails(job._id)}
                    >
                      <FiEye size={16} />
                    </Button>

                    <Button
                      isIconOnly
                      size="sm"
                      variant="tertiary"
                      aria-label="Edit job"
                      onPress={() => handleEdit(job._id)}
                    >
                      <FiEdit size={16} />
                    </Button>

                    <Button
                      isIconOnly
                      size="sm"
                      variant="tertiary"
                      className="text-red-400"
                      aria-label="Delete job"
                      onPress={() => handleDelete(job._id)}
                    >
                      <FiTrash2 size={16} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="px-5 py-12 text-center text-gray-400">
                No jobs found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default JobsTable;
