import { getJobs } from "@/lib/api/jobs";
import JobFilters from "@/components/jobs/JobFilters";

const JobsPage = async () => {
  const jobs = await getJobs();

  return (
    <div className="container mx-auto my-12 px-4">
      <JobFilters jobs={jobs} />
    </div>
  );
};

export default JobsPage;
