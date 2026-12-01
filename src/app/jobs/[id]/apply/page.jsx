import { getJobById } from "@/lib/api/jobs";
import { getUserSession } from "@/lib/core/session";
import { getApplicationByApplicant } from "@/lib/api/applications";
import { redirect } from "next/navigation";
import JobApply from "./JobApply";
import Link from "next/link";
import {
  FiBriefcase,
  FiCheckCircle,
  FiLock,
  FiTrendingUp,
} from "react-icons/fi";
import { FaCrown } from "react-icons/fa";
import { getPlanById } from "@/lib/api/plans";

const ApplyPage = async ({ params }) => {
  const { id } = await params;
  const user = await getUserSession();

  // User must be logged in
  if (!user) {
    redirect(`/login?redirect=/jobs/${id}/apply`);
  }

  // Only job seekers can apply
  if (user.role !== "seeker") {
    return (
      <div className="container mx-auto min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md text-center bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
          <FiLock className="text-4xl text-amber-500 mx-auto mb-4" />

          <h2 className="text-xl font-bold text-white mb-2">
            Access Restricted
          </h2>

          <p className="text-zinc-400">
            Only job seekers can apply for this position. Please login with a
            seeker account to proceed.
          </p>

          <Link
            href="/jobs"
            className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg transition"
          >
            Browse Jobs
          </Link>
        </div>
      </div>
    );
  }

  const applications = await getApplicationByApplicant(user.id);

  const plan = await getPlanById(user?.plan || "seeker_free");

  const job = await getJobById(id);

  const used = applications.length;
  const limit = plan.maxApplicationsPerMonth;
  const remaining = Math.max(limit - used, 0);
  const progress = Math.min((used / limit) * 100, 100);
  const canApply = used < limit;

  return (
    <div className="container mx-auto min-h-screen px-4 py-10">
      {/* Page Heading */}
      <div className="max-w-3xl mx-auto text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 px-4 py-2 rounded-full text-sm mb-4">
          <FiBriefcase />
          Job Application
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          Take the Next Step in Your Career
        </h1>

        <p className="text-zinc-400 mt-2 text-sm sm:text-base">
          Submit your application and move one step closer to your dream job.
        </p>
      </div>

      {/* Application Usage Card */}
      <div className="max-w-2xl mx-auto mb-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Plan Information */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <FaCrown className="text-2xl text-blue-400" />
              </div>

              <div>
                <p className="text-sm text-zinc-400">Your Current Plan</p>

                <h3 className="text-lg font-bold text-white">
                  {plan.name} Plan
                </h3>
              </div>
            </div>

            {/* Application Count */}
            <div className="sm:text-right">
              <p className="text-sm text-zinc-400">Applications Used</p>

              <p className="text-2xl font-bold text-white">
                {used}
                <span className="text-zinc-500 text-base font-normal">
                  {" "}
                  / {limit}
                </span>
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-zinc-400">Monthly Application Limit</span>

              <span className="text-blue-400 font-medium">
                {Math.round(progress)}%
              </span>
            </div>

            <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  canApply ? "bg-blue-500" : "bg-amber-500"
                }`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Remaining Applications */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-5 pt-5 border-t border-zinc-800">
            <div className="flex items-center gap-2 text-sm">
              <FiCheckCircle
                className={canApply ? "text-emerald-400" : "text-amber-400"}
              />

              <span className="text-zinc-300">
                {canApply
                  ? `${remaining} application${remaining > 1 ? "s" : ""} remaining this month`
                  : "Monthly application limit reached"}
              </span>
            </div>

            <Link
              href="/plans"
              className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition"
            >
              <FiTrendingUp />
              Upgrade Plan
            </Link>
          </div>
        </div>
      </div>

      {/* Application Form / Limit Reached */}
      {canApply ? (
        <JobApply applicant={user} job={job} />
      ) : (
        <div className="max-w-2xl mx-auto bg-zinc-900 border border-zinc-800 rounded-2xl p-8 sm:p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-5">
            <FiLock className="text-3xl text-amber-400" />
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Monthly Limit Reached!
          </h2>

          <p className="text-zinc-400 mt-3 max-w-md mx-auto">
            You have used all your free job applications for this month. Upgrade
            your plan to apply for more opportunities.
          </p>

          <Link
            href="/plan"
            className="inline-flex items-center gap-2 mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3 rounded-xl transition"
          >
            <FaCrown />
            Explore Plans
          </Link>
        </div>
      )}
    </div>
  );
};

export default ApplyPage;
