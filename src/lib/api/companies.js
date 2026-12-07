import { protectedFetch, serverFetch } from "../core/server";

export const getRecruiterCompany = async (recruiterId) => {
  return serverFetch(`/api/my/companies?recruiterId=${recruiterId}`);
};

//get companies for admin
export const getCompanies = async () => {
  return protectedFetch("/api/companies");
};
