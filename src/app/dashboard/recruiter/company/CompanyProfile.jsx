"use client";

import { useState } from "react";

import {
  FiPlus,
  FiEdit,
  FiGlobe,
  FiMapPin,
  FiUsers,
  FiBriefcase,
} from "react-icons/fi";
import Image from "next/image";
import CompanyModal from "@/components/dashboard/recruiters/CompanyModal";
import { FaRegBuilding } from "react-icons/fa";
import { createCompany } from "@/lib/actions/companies";
import toast from "react-hot-toast";

// Fake API - Replace it with your real API later
const companyAPI = {
  update: async (id, data, previousCompany) => {
    await new Promise((resolve) => setTimeout(resolve, 800));

    return {
      ...previousCompany,
      ...data,
      companyId: id,
    };
  },
};

const CompanyProfile = ({ recruiter, recruiterCompany }) => {
  const [company, setCompany] = useState(recruiterCompany);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Open modal for registration
  const handleRegister = () => {
    setIsModalOpen(true);
  };

  // Open modal for editing
  const handleEdit = () => {
    setIsModalOpen(true);
  };

  // Handle form submission
  const handleSubmit = async (CompanyData) => {
    try {
      setIsSubmitting(true);

      let result;

      if (!company?._id && company?.status) {
        // Update existing company
        result = await companyAPI.update(
          company.companyId,
          CompanyData,
          company,
        );
      } else {
        // Create new company using Server Action
        CompanyData.recruiterId = recruiter?.id;
        CompanyData.status = "Pending";
        result = await createCompany(CompanyData);
      }

      // Update company state
      setCompany(result.company || result);
      toast.success("Company profile created successfully");
      // Close modal
      setIsModalOpen(false);
    } catch (error) {
      console.error("Company operation failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Company not registered
  if (!company?._id) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center p-6">
        <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#151515] p-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
            <FaRegBuilding size={30} />
          </div>

          <h1 className="text-2xl font-semibold text-white">
            Register Your Company
          </h1>

          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-400">
            Create your company profile to start posting jobs and finding the
            right candidates for your team.
          </p>

          <button
            onClick={handleRegister}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            <FiPlus size={18} />
            Register Company
          </button>
        </div>

        <CompanyModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleSubmit}
          company={null}
        />
      </div>
    );
  }

  // Company registered
  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">My Company</h1>

          <p className="mt-1 text-sm text-gray-400">
            Manage your company profile and information.
          </p>
        </div>

        <button
          onClick={handleEdit}
          className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-violet-700"
        >
          <FiEdit size={16} />
          Edit Company
        </button>
      </div>

      {/* Company Profile Card */}
      <div className="rounded-2xl border border-white/10 bg-[#151515] p-6">
        {/* Company Header */}
        <div className="flex flex-wrap items-start gap-5">
          {company.logo ? (
            <Image
              height="200"
              width="200"
              src={company.logo}
              alt={`${company.name} || logo`}
              className="h-20 w-20 rounded-xl border border-white/10 bg-white object-contain p-2"
            />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
              <FaRegBuilding size={32} />
            </div>
          )}

          <div className="flex-1">
            <h2 className="text-xl font-semibold text-white">{company.name}</h2>

            <p className="mt-1 text-sm text-gray-400">{company.industry}</p>

            <span
              className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                company.status === "Approved"
                  ? "bg-green-500/10 text-green-400"
                  : company.status === "Rejected"
                    ? "bg-red-500/10 text-red-400"
                    : "bg-yellow-500/10 text-yellow-400"
              }`}
            >
              {company.status}
            </span>
          </div>
        </div>

        <div className="my-6 border-t border-white/10" />

        {/* Company Information */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <FiMapPin className="mt-1 text-violet-400" />
            <div>
              <p className="text-xs text-gray-500">Location</p>
              <p className="mt-1 text-sm text-white">{company.location}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <FiUsers className="mt-1 text-violet-400" />
            <div>
              <p className="text-xs text-gray-500">Employees</p>
              <p className="mt-1 text-sm text-white">{company.employeeCount}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <FiBriefcase className="mt-1 text-violet-400" />
            <div>
              <p className="text-xs text-gray-500">Industry</p>
              <p className="mt-1 text-sm text-white">{company.industry}</p>
            </div>
          </div>

          {company.website && (
            <div className="flex items-start gap-3">
              <FiGlobe className="mt-1 text-violet-400" />
              <div>
                <p className="text-xs text-gray-500">Website</p>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block break-all text-sm text-violet-400 hover:underline"
                >
                  {company.website}
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Description */}
        <div className="mt-8 border-t border-white/10 pt-6">
          <h3 className="text-sm font-semibold text-white">About Company</h3>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            {company.description}
          </p>
        </div>
      </div>

      {/* Edit Modal */}
      <CompanyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        company={company}
        isSubmitting={isSubmitting}
      />
    </div>
  );
};

export default CompanyProfile;
