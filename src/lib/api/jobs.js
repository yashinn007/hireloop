import { serverFetch } from "../core/server";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

// export const getJobs = async () => {
//   return serverFetch("/api/jobs");
// };

export const getJobs = async (params = {}) => {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value && value !== "all") {
      query.set(key, value);
    }
  });

  return serverFetch(`/api/jobs?${query.toString()}`);
};

export const getJobById = async (jobId) => {
  return serverFetch(`/api/jobs/${jobId}`);
};

export const getCompanyJobs = async (companyId, status = "active") => {
  const res = await fetch(
    `${baseUrl}/api/jobs?companyId=${companyId}&status=${status}`,
  );
  return res.json();
};
