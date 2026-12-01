import { getJobById } from "@/lib/api/jobs";
import { getUserSession } from "@/lib/core/session";
import { redirect } from "next/navigation";
import JobApply from "./JobApply";

const ApplyPage = async ({ params }) => {
  const { id } = await params;
  const user = await getUserSession();

  //user have to be loged in for apply jobs
  if (!user) {
    redirect(`/login?redirect=/jobs/${id}/apply`);
  }

  if (user.role !== "seeker") {
    return (
      <div className="container mx-auto min-h-[70vh] flex justify-center items-center">
        <p className="text-zinc-400 text-lg">
          Only job Seeker can apply for this position. <br />
          Please login with a seeker account to proceed.
        </p>
      </div>
    );
  }

  const job = await getJobById(id);

  return (
    <div className="container mx-auto min-h-screen">
      <JobApply applicant={user} job={job}></JobApply>
    </div>
  );
};

export default ApplyPage;
