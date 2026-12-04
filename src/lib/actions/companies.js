"use server";

import { revalidatePath } from "next/cache";
import { serverMutation } from "../core/server";

export const createCompany = async (newCompanyData) => {
  return await serverMutation("/api/companies", newCompanyData);
};

export const updateCompany = async (id, status) => {
  const result = await serverMutation(`/api/companies/${id}`, status, "PATCH");
  revalidatePath("/dashboard/admin/companies");
  return result;
};
