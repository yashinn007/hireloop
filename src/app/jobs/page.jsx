import { getJobs } from "@/lib/api/jobs";
import JobFilters from "@/components/jobs/JobFilters";

const JobsPage = async ({ searchParams }) => {
  const params = await searchParams;

  const result = await getJobs(params);

  return (
    <div className="container mx-auto my-12 px-4">
      <JobFilters
        jobs={result.jobs}
        filterOptions={result.filterOptions}
        pagination={result.pagination}
      />
    </div>
  );
};

export default JobsPage;
