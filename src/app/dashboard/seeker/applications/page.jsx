import { getApplicationByApplicant } from "@/lib/api/applications";
import { getUserSession } from "@/lib/core/session";
import AppliedJobsTable from "./AppliedJobsTable";

const ApplicationsPage = async () => {
  const user = await getUserSession();
  const jobs = await getApplicationByApplicant(user.id);
  return (
    <div className="space-y-6 p-10">
      <div>
        <h1 className="text-3xl font-bold">My Applications</h1>
        <p className="mt-1 text-md text-default-500">
          Track and manage your job applications.
        </p>
      </div>

      <AppliedJobsTable applications={jobs || []} />
    </div>
  );
};

export default ApplicationsPage;
