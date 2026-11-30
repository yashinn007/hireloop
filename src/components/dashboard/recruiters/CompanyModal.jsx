"use client";

import { FiX, FiGlobe, FiMapPin, FiImage } from "react-icons/fi";

const CompanyModal = ({ isOpen, onClose, onSubmit, isSubmitting, company }) => {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const CompanyData = Object.fromEntries(formData.entries());
    console.log(CompanyData);

    onSubmit(CompanyData);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-[#151515] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <h2 className="text-xl font-semibold text-white">
              {company ? "Edit Company" : "Register New Company"}
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              {company
                ? "Update your company information."
                : "Enter your business details to start hiring."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 transition hover:text-white"
            aria-label="Close modal"
          >
            <FiX size={22} />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-5 px-6 py-6 sm:grid-cols-2">
            {/* Company Name */}
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Company Name *
              </label>

              <input
                type="text"
                name="name"
                required
                defaultValue={company?.name || ""}
                placeholder="e.g. Acme Corp"
                className="w-full rounded-lg border border-white/10 bg-[#222] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-violet-500"
              />
            </div>

            {/* Industry */}
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Industry / Category *
              </label>

              <select
                name="industry"
                required
                defaultValue={company?.industry || ""}
                className="w-full rounded-lg border border-white/10 bg-[#222] px-4 py-3 text-sm text-white outline-none focus:border-violet-500"
              >
                <option value="" disabled>
                  Select industry
                </option>
                <option value="Technology">Technology</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Education">Education</option>
                <option value="Finance">Finance</option>
                <option value="Engineering">Engineering</option>
                <option value="Marketing">Marketing</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Website URL */}
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Website URL
              </label>

              <div className="flex overflow-hidden rounded-lg border border-white/10 bg-[#222] focus-within:border-violet-500">
                <span className="flex items-center border-r border-white/10 px-3 text-gray-500">
                  <FiGlobe />
                </span>

                <input
                  type="url"
                  name="website"
                  defaultValue={company?.website || ""}
                  placeholder="https://www.company.com"
                  className="w-full bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-gray-500"
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Location *
              </label>

              <div className="flex overflow-hidden rounded-lg border border-white/10 bg-[#222] focus-within:border-violet-500">
                <span className="flex items-center border-r border-white/10 px-3 text-gray-500">
                  <FiMapPin />
                </span>

                <input
                  type="text"
                  name="location"
                  required
                  defaultValue={company?.location || ""}
                  placeholder="City, Country"
                  className="w-full bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-gray-500"
                />
              </div>
            </div>

            {/* Employee Count */}
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Employee Count Range *
              </label>

              <select
                name="employeeCount"
                required
                defaultValue={company?.employeeCount || ""}
                className="w-full rounded-lg border border-white/10 bg-[#222] px-4 py-3 text-sm text-white outline-none focus:border-violet-500"
              >
                <option value="" disabled>
                  Select employee range
                </option>
                <option value="1-10 employees">1-10 employees</option>
                <option value="11-50 employees">11-50 employees</option>
                <option value="51-200 employees">51-200 employees</option>
                <option value="201-500 employees">201-500 employees</option>
                <option value="501-1000 employees">501-1000 employees</option>
                <option value="1000+ employees">1000+ employees</option>
              </select>
            </div>

            {/* Company Logo URL */}
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Company Logo URL
              </label>

              <div className="flex overflow-hidden rounded-lg border border-white/10 bg-[#222] focus-within:border-violet-500">
                <span className="flex items-center border-r border-white/10 px-3 text-gray-500">
                  <FiImage />
                </span>

                <input
                  type="url"
                  name="logo"
                  defaultValue={company?.logo || ""}
                  placeholder="https://example.com/logo.png"
                  className="w-full bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-gray-500"
                />
              </div>
            </div>

            {/* Description */}
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm text-gray-300">
                Brief Description *
              </label>

              <textarea
                name="description"
                required
                rows={4}
                defaultValue={company?.description || ""}
                placeholder="Tell us about your company's mission and culture..."
                className="w-full resize-none rounded-lg border border-white/10 bg-[#222] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-violet-500"
              />
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex justify-end gap-3 border-t border-white/10 bg-[#191919] px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/10 px-5 py-2.5 text-sm text-gray-300 transition hover:bg-white/5"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting
                ? "Please wait..."
                : company
                  ? "Update Company"
                  : "Register Company"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CompanyModal;
