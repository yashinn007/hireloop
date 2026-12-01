import { getJobById } from "@/lib/api/jobs";
import Image from "next/image";
import Link from "next/link";
import {
  FiMapPin,
  FiBriefcase,
  FiCalendar,
  FiDollarSign,
  FiClock,
  FiGlobe,
  FiArrowLeft,
  FiCheckCircle,
  FiArrowUpRight,
  FiUsers,
} from "react-icons/fi";

const formatSalary = (min, max, currency = "BDT") => {
  const formatter = new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  });

  return `${formatter.format(min)} - ${formatter.format(max)}`;
};

const formatDate = (date) => {
  if (!date) return "Not specified";

  return new Date(`${date.slice(0, 10)}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const JobDetailPage = async ({ params }) => {
  const { id } = await params;
  const job = await getJobById(id);

  if (!job) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-semibold text-white">Job Not Found</h2>
        <p className="mt-2 text-gray-400">
          This job may have been removed or is no longer available.
        </p>
        <Link
          href="/jobs"
          className="mt-6 inline-flex items-center gap-2 text-purple-400 hover:text-purple-300"
        >
          <FiArrowLeft />
          Back to Jobs
        </Link>
      </div>
    );
  }

  const {
    _id,
    title,
    companyName,
    companyLogo,
    category,
    jobType,
    salaryMin,
    salaryMax,
    currency,
    isRemote,
    location,
    deadline,
    responsibilities,
    requirements,
    benefits,
    status,
  } = job;

  const renderList = (content) => {
    if (!content) return [];

    return content
      .split(/[.\n]/)
      .map((item) => item.trim())
      .filter(Boolean);
  };

  return (
    <main className="min-h-screen bg-[#0d0d0d] py-10 text-white sm:py-14">
      <div className="container mx-auto max-w-6xl px-4">
        {/* Back Button */}
        <Link
          href="/jobs"
          className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
        >
          <FiArrowLeft />
          Back to Jobs
        </Link>

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Job Header */}
            <div className="rounded-2xl border border-white/10 bg-[#151515] p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                {/* Company Logo */}
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-2">
                  <Image
                    src={companyLogo}
                    alt={`${companyName} logo`}
                    fill
                    sizes="64px"
                    className="object-contain p-2"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm text-gray-400">{companyName}</p>

                  <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
                    {title}
                  </h1>

                  <p className="mt-2 text-sm text-purple-400">{category}</p>

                  <div className="mt-4 flex flex-wrap gap-3 text-sm text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <FiMapPin className="text-purple-400" />
                      {isRemote ? "Remote" : location}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <FiBriefcase className="text-purple-400" />
                      {jobType}
                    </span>
                  </div>
                </div>

                <span className="w-fit rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-medium capitalize text-emerald-400">
                  {status}
                </span>
              </div>

              {/* Salary */}
              <div className="mt-7 border-t border-white/10 pt-6">
                <p className="text-sm text-gray-400">Salary Range</p>
                <p className="mt-1 text-2xl font-bold text-purple-400">
                  {formatSalary(salaryMin, salaryMax, currency)}
                  <span className="ml-2 text-sm font-normal text-gray-500">
                    / month
                  </span>
                </p>
              </div>
            </div>

            {/* Job Description */}
            <div className="rounded-2xl border border-white/10 bg-[#151515] p-6 sm:p-8">
              <h2 className="text-xl font-semibold">Job Responsibilities</h2>

              <div className="mt-5 space-y-3">
                {renderList(responsibilities).map((item, index) => (
                  <div
                    key={index}
                    className="flex gap-3 text-sm leading-7 text-gray-400"
                  >
                    <FiCheckCircle className="mt-1 shrink-0 text-purple-400" />
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Requirements */}
            <div className="rounded-2xl border border-white/10 bg-[#151515] p-6 sm:p-8">
              <h2 className="text-xl font-semibold">Requirements</h2>

              <div className="mt-5 space-y-3">
                {renderList(requirements).map((item, index) => (
                  <div
                    key={index}
                    className="flex gap-3 text-sm leading-7 text-gray-400"
                  >
                    <FiCheckCircle className="mt-1 shrink-0 text-purple-400" />
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div className="rounded-2xl border border-white/10 bg-[#151515] p-6 sm:p-8">
              <h2 className="text-xl font-semibold">Benefits & Perks</h2>

              <div className="mt-5 space-y-3">
                {renderList(benefits).map((item, index) => (
                  <div
                    key={index}
                    className="flex gap-3 text-sm leading-7 text-gray-400"
                  >
                    <FiCheckCircle className="mt-1 shrink-0 text-purple-400" />
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-8">
            {/* Apply Card */}
            <div className="rounded-2xl border border-white/10 bg-[#151515] p-6">
              <h2 className="text-lg font-semibold">Interested in this job?</h2>

              <p className="mt-2 text-sm leading-6 text-gray-400">
                Submit your application and take the next step in your career.
              </p>

              {status === "active" ? (
                <Link
                  href={`/jobs/${_id}/apply`}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700"
                >
                  Apply Now
                  <FiArrowUpRight size={18} />
                </Link>
              ) : (
                <button
                  disabled
                  className="mt-6 w-full cursor-not-allowed rounded-xl bg-gray-700 px-5 py-3 font-semibold text-gray-400"
                >
                  Applications Closed
                </button>
              )}

              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5 text-sm text-gray-400">
                <FiCalendar className="shrink-0 text-purple-400" />
                <div>
                  <p className="text-xs text-gray-500">Application Deadline</p>
                  <p className="mt-1 text-white">{formatDate(deadline)}</p>
                </div>
              </div>
            </div>

            {/* Job Overview */}
            <div className="rounded-2xl border border-white/10 bg-[#151515] p-6">
              <h2 className="text-lg font-semibold">Job Overview</h2>

              <div className="mt-5 space-y-5">
                <div className="flex gap-3">
                  <FiBriefcase className="mt-1 text-xl text-purple-400" />
                  <div>
                    <p className="text-xs text-gray-500">Job Type</p>
                    <p className="mt-1 text-sm">{jobType}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <FiMapPin className="mt-1 text-xl text-purple-400" />
                  <div>
                    <p className="text-xs text-gray-500">Location</p>
                    <p className="mt-1 text-sm">{location}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <FiGlobe className="mt-1 text-xl text-purple-400" />
                  <div>
                    <p className="text-xs text-gray-500">Workplace</p>
                    <p className="mt-1 text-sm">
                      {isRemote ? "Remote" : "On-site"}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <FiDollarSign className="mt-1 text-xl text-purple-400" />
                  <div>
                    <p className="text-xs text-gray-500">Salary</p>
                    <p className="mt-1 text-sm">
                      {formatSalary(salaryMin, salaryMax, currency)}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <FiCalendar className="mt-1 text-xl text-purple-400" />
                  <div>
                    <p className="text-xs text-gray-500">Deadline</p>
                    <p className="mt-1 text-sm">{formatDate(deadline)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Company Information */}
            <div className="rounded-2xl border border-white/10 bg-[#151515] p-6">
              <h2 className="text-lg font-semibold">About the Company</h2>

              <div className="mt-4 flex items-center gap-3">
                <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white">
                  {companyLogo && (
                    <Image
                      src={companyLogo}
                      alt={`${companyName} logo`}
                      fill
                      sizes="48px"
                      className="object-contain p-1.5"
                    />
                  )}
                </div>

                <p className="font-medium">{companyName}</p>
              </div>

              <p className="mt-4 text-sm text-gray-400">
                Explore this opportunity and become part of the team at{" "}
                {companyName}.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default JobDetailPage;
