import JobsTable from "@/components/dashboard/JobsTable";
import { getRecruiterCompany } from "@/lib/api/companies";
import { getCompanyJobs } from "@/lib/api/jobs";
import { getUserSession } from "@/lib/core/session";

const RecruiterJobs = async () => {
  const user = await getUserSession();
  const company = await getRecruiterCompany(user.id);

  const jobs = await getCompanyJobs(company._id);
  return (
    <div className="min-h-screen space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Manage Jobs</h1>

        <p className="mt-1 text-sm text-gray-400">
          Manage all your company job postings.
        </p>
      </div>

      <JobsTable jobs={jobs || []} />
    </div>
  );
};

export default RecruiterJobs;
