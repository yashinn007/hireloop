"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

import {
  FiSearch,
  FiMapPin,
  FiBriefcase,
  FiMonitor,
  FiDollarSign,
  FiX,
  FiSliders,
} from "react-icons/fi";

import JobCard from "@/components/jobs/JobsCard";
import JobsPagination from "./JobsPagination";

const JobFilters = ({ jobs = [], filterOptions = {}, pagination }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const queryString = searchParams.toString();

  // Filter values from URL
  const category = searchParams.get("category") || "all";
  const jobType = searchParams.get("jobType") || "all";
  const location = searchParams.get("location") || "all";
  const workplace = searchParams.get("workplace") || "all";
  const salary = searchParams.get("salary") || "all";

  const [search, setSearch] = useState(searchParams.get("search") || "");

  // Filter options
  const categories = filterOptions.categories || [];
  const jobTypes = filterOptions.jobTypes || [];
  const locations = filterOptions.locations || [];

  // Update URL Query Parameters
  const updateQuery = (key, value) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value && value !== "all") {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    // Reset pagination when filters change
    params.delete("page");

    const query = params.toString();

    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  // Sync search input with URL
  useEffect(() => {
    setSearch(searchParams.get("search") || "");
  }, [queryString]);

  // Search debounce
  useEffect(() => {
    const currentSearch = searchParams.get("search") || "";

    if (search.trim() === currentSearch) return;

    const timer = setTimeout(() => {
      updateQuery("search", search.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  // Clear all filters
  const clearFilters = () => {
    const params = new URLSearchParams(searchParams.toString());

    [
      "search",
      "category",
      "jobType",
      "location",
      "workplace",
      "salary",
      "page",
    ].forEach((key) => params.delete(key));

    setSearch("");

    const query = params.toString();

    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  // Check active filters
  const hasActiveFilters =
    search.trim() !== "" ||
    category !== "all" ||
    jobType !== "all" ||
    location !== "all" ||
    workplace !== "all" ||
    salary !== "all";

  // Reusable select styling
  const selectClass =
    "w-full rounded-xl border border-white/10 bg-[#222222] px-3 py-3 text-sm text-gray-200 outline-none transition focus:border-purple-500";

  return (
    <div className="space-y-7">
      {/* Search and Filters */}
      <div className="rounded-2xl border border-white/10 bg-[#151515] p-5 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              <FiSliders className="text-purple-400" />
              Find Your Dream Job
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Search and filter jobs to find the right opportunity.
            </p>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="flex items-center gap-1.5 text-sm text-purple-400 transition hover:text-purple-300"
            >
              <FiX size={16} />
              Clear filters
            </button>
          )}
        </div>

        {/* Search Input */}
        <div className="relative mb-5">
          <FiSearch
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by job title, company, or keywords..."
            className="w-full rounded-xl border border-white/10 bg-[#222222] py-3.5 pl-11 pr-4 text-sm text-white outline-none placeholder:text-gray-500 transition focus:border-purple-500"
          />
        </div>

        {/* Filter Options */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Category */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-300">
              <FiBriefcase className="text-purple-400" />
              Category
            </label>

            <select
              value={category}
              onChange={(e) => updateQuery("category", e.target.value)}
              className={selectClass}
            >
              <option value="all">All Categories</option>

              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Job Type */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-300">
              <FiBriefcase className="text-purple-400" />
              Job Type
            </label>

            <select
              value={jobType}
              onChange={(e) => updateQuery("jobType", e.target.value)}
              className={selectClass}
            >
              <option value="all">All Job Types</option>

              {jobTypes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-300">
              <FiMapPin className="text-purple-400" />
              Location
            </label>

            <select
              value={location}
              onChange={(e) => updateQuery("location", e.target.value)}
              className={selectClass}
            >
              <option value="all">All Locations</option>

              {locations.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Workplace */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-300">
              <FiMonitor className="text-purple-400" />
              Workplace
            </label>

            <select
              value={workplace}
              onChange={(e) => updateQuery("workplace", e.target.value)}
              className={selectClass}
            >
              <option value="all">All Workplaces</option>
              <option value="remote">Remote</option>
              <option value="onsite">On-site</option>
            </select>
          </div>

          {/* Salary */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-300">
              <FiDollarSign className="text-purple-400" />
              Minimum Salary
            </label>

            <select
              value={salary}
              onChange={(e) => updateQuery("salary", e.target.value)}
              className={selectClass}
            >
              <option value="all">Any Salary</option>
              <option value="30000">৳30,000+</option>
              <option value="50000">৳50,000+</option>
              <option value="80000">৳80,000+</option>
              <option value="100000">৳100,000+</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Available Jobs</h3>

        <p className="text-sm text-gray-400">{jobs.length} jobs found</p>
      </div>

      {/* Job Cards */}
      {jobs.length > 0 ? (
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </section>
      ) : (
        <div className="rounded-2xl border border-dashed border-white/10 bg-[#151515] px-5 py-16 text-center">
          <FiSearch className="mx-auto mb-4 text-4xl text-gray-500" />

          <h3 className="text-lg font-semibold text-white">No jobs found</h3>

          <p className="mt-2 text-sm text-gray-400">
            Try changing your search keywords or filters.
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-purple-700"
          >
            Clear All Filters
          </button>
        </div>
      )}
      <JobsPagination pagination={pagination} />
    </div>
  );
};

export default JobFilters;
