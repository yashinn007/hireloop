import { Card } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import {
  FiMapPin,
  FiBriefcase,
  FiCalendar,
  FiArrowUpRight,
  FiDollarSign,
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
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const JobCard = ({ job }) => {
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
  } = job;

  return (
    <Card className="group w-full max-w-sm rounded-3xl border border-white/5 bg-[#151515] p-5 text-white transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:shadow-xl hover:shadow-purple-500/5">
      {/* Company Information */}
      <Card.Header className="flex flex-row items-center gap-3 p-0">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1">
          <Image
            src={companyLogo}
            alt={`${companyName} logo`}
            width={400}
            height={400}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-white">
            {companyName}
          </p>
          <p className="text-xs text-gray-500">{category}</p>
        </div>

        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
          Active
        </span>
      </Card.Header>

      {/* Job Information */}
      <Card.Content className="mt-6 flex flex-col gap-4 p-0">
        <div>
          <Card.Title className="text-xl font-semibold tracking-tight text-white">
            {title}
          </Card.Title>

          <Card.Description className="mt-2 line-clamp-2 text-sm leading-6 text-gray-400">
            {responsibilities}
          </Card.Description>
        </div>

        {/* Job Details */}
        <div className="flex flex-wrap gap-2">
          <span className="flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-gray-300">
            <FiMapPin size={13} className="text-purple-400" />
            {isRemote ? "Remote" : location}
          </span>

          <span className="flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-gray-300">
            <FiBriefcase size={13} className="text-purple-400" />
            {jobType}
          </span>

          <span className="flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-gray-300">
            <FiDollarSign size={13} className="text-purple-400" />
            {formatSalary(salaryMin, salaryMax, currency)}
          </span>
        </div>

        {/* Application Deadline */}
        <div className="flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-gray-400">
          <FiCalendar size={15} className="text-purple-400" />
          <span>Apply before: {formatDate(deadline)}</span>
        </div>
      </Card.Content>

      {/* Apply Button */}
      <Card.Footer className="mt-5 border-t border-white/10 p-0 pt-4">
        <Link
          href={`/jobs/${_id}/apply`}
          className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-purple-400"
        >
          Apply Now
          <FiArrowUpRight
            size={16}
            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>
      </Card.Footer>
    </Card>
  );
};

export default JobCard;
