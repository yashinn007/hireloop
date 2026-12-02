import Link from "next/link";
import { Table } from "@heroui/react";
import { FiBriefcase, FiEye } from "react-icons/fi";

const statusStyles = {
  applied: "bg-zinc-700/50 text-zinc-300",
  review: "bg-amber-500/15 text-amber-400",
  "in review": "bg-amber-500/15 text-amber-400",
  shortlisted: "bg-blue-500/15 text-blue-400",
  rejected: "bg-red-500/15 text-red-400",
  offered: "bg-emerald-500/15 text-emerald-400",
};

const formatDate = (date) => {
  if (!date) return "—";

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
  }).format(new Date(date));
};

const AppliedJobsTable = ({ applications = [] }) => {
  if (!applications.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-default-200 bg-content1 px-6 py-16 text-center">
        <FiBriefcase className="mb-4 text-4xl text-default-400" />
        <h3 className="text-lg font-semibold">No applications yet</h3>
        <p className="mt-2 text-sm text-default-500">
          Start exploring jobs and submit your first application.
        </p>
        <Link
          href="/dashboard/seeker/jobs"
          className="mt-5 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-white"
        >
          Explore Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-default-200 bg-content1">
      <Table variant="secondary" className="w-full">
        <Table.ScrollContainer>
          <Table.Content aria-label="My job applications">
            <Table.Header className="bg-default-100">
              <Table.Column id="job" isRowHeader className="min-w-[230px]">
                Job Title
              </Table.Column>
              <Table.Column id="company" className="min-w-[150px]">
                Company
              </Table.Column>
              <Table.Column id="date" className="min-w-[130px]">
                Applied
              </Table.Column>
              <Table.Column id="status" className="min-w-[130px]">
                Status
              </Table.Column>
              <Table.Column id="action" className="min-w-[100px] text-right">
                Action
              </Table.Column>
            </Table.Header>

            <Table.Body>
              {applications.map((application) => {
                // Adjust these fallbacks to match your API response.
                const job = application.job || application.jobDetails || {};

                const company = application.company || job.company || {};

                const title =
                  application.jobTitle || job.title || "Untitled Job";

                const companyName =
                  application.companyName ||
                  company.name ||
                  job.companyName ||
                  "Unknown Company";

                const jobType =
                  job.jobType || application.jobType || "Full-time";

                const workMode =
                  job.workMode || application.workMode || "On-site";

                const status = (application.status || "Applied").toLowerCase();

                const statusClass =
                  statusStyles[status] || "bg-zinc-700/50 text-zinc-300";

                const applicationId = application._id;

                return (
                  <Table.Row
                    key={applicationId}
                    id={String(applicationId)}
                    className="border-b border-default-200 transition-colors hover:bg-default-100"
                  >
                    <Table.Cell>
                      <div className="flex items-center gap-3 py-1">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-default-200 text-default-600">
                          <FiBriefcase size={17} />
                        </div>

                        <div>
                          <p className="font-medium text-foreground">{title}</p>
                          <p className="mt-0.5 text-xs text-default-500">
                            {jobType} · {workMode}
                          </p>
                        </div>
                      </div>
                    </Table.Cell>

                    <Table.Cell>
                      <span className="text-sm text-default-600">
                        {companyName}
                      </span>
                    </Table.Cell>

                    <Table.Cell>
                      <span className="text-sm text-default-500">
                        {formatDate(
                          application.appliedAt || application.createdAt,
                        )}
                      </span>
                    </Table.Cell>

                    <Table.Cell>
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusClass}`}
                      >
                        {application.status || "Applied"}
                      </span>
                    </Table.Cell>

                    <Table.Cell>
                      <div className="flex justify-end">
                        <Link
                          href={`/dashboard/seeker/applications/${applicationId}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-default-600 transition hover:text-primary"
                        >
                          <FiEye size={15} />
                          Details
                        </Link>
                      </div>
                    </Table.Cell>
                  </Table.Row>
                );
              })}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  );
};

export default AppliedJobsTable;
