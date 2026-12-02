"use client";

import { submitApplication } from "@/lib/actions/applications";
import {
  Button,
  Description,
  Input,
  InputGroup,
  Label,
  TextArea,
  TextField,
} from "@heroui/react";
import toast from "react-hot-toast";
import { FiFileText, FiSend } from "react-icons/fi";

const JobApply = ({ job, applicant }) => {
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const submissionData = {
      jobId: job?._id,
      jobTitle: job?.title,
      companyName: job?.companyName,
      applicantId: applicant.id,
      applicantName: applicant.name,
      applicantEmail: applicant.email,
      resumeLink: formData.get("resumeLink"),
      coverLetter: formData.get("coverLetter"),
      expectedSalary: formData.get("expectedSalary"),
      additionalInfo: formData.get("additionalInfo"),
      status: "applied",
    };

    //console.log(submissionData);
    const res = await submitApplication(submissionData);
    if (res.insertedId) {
      toast.success("Your Application submitted successfull");
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto py-10 px-4">
      {/* Form Header */}
      <div className="mb-7">
        <h2 className="text-2xl font-bold text-white">Apply for {job.title}</h2>

        <p className="text-sm text-zinc-400 mt-2">
          Complete the form below to submit your application.
        </p>
      </div>

      {/* Application Form Card */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-7">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Applicant Information */}
          <div>
            <h3 className="text-base font-semibold text-white mb-4">
              Personal Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="w-full min-w-0">
                <Input
                  label="Full Name"
                  value={applicant.name || ""}
                  readOnly
                  variant="bordered"
                  className="w-full"
                />
              </div>

              <div className="w-full min-w-0">
                <Input
                  label="Email Address"
                  value={applicant.email || ""}
                  readOnly
                  variant="bordered"
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Resume Information */}
          <div className="flex flex-col gap-2">
            <h3 className="text-base font-semibold text-white">
              Application Details
            </h3>

            {/* <div className="w-full">
              <Input
                name="resumeLink"
                label="Resume Link"
                placeholder="https://drive.google.com/..."
                description="Paste your Google Drive or other shareable resume link."
                required
                variant="bordered"
                startContent={<FiFileText />}
                className="w-full"
              />
            </div> */}
            <TextField fullWidth isRequired name="resumeLink">
              <Label>Resume Link</Label>
              <InputGroup fullWidth>
                <InputGroup.Prefix>
                  <FiFileText className="size-4 text-muted" />
                </InputGroup.Prefix>
                <InputGroup.Input
                  type="url"
                  placeholder="https://drive.google.com/..."
                />
              </InputGroup>
              <Description>
                Paste your Google Drive or other shareable resume link.
              </Description>
            </TextField>
          </div>

          {/* Cover Letter */}
          <TextField fullWidth name="coverLetter">
            <Label>Cover Letter</Label>
            <TextArea
              placeholder="Tell the employer why you are a good fit for this position..."
              rows={4}
              className="w-full"
            />
          </TextField>

          {/* Expected Salary */}
          <div className="w-full">
            <Label>Expected Salery</Label>
            <Input
              name="expectedSalary"
              label="Expected Salary"
              placeholder="e.g. 40,000 BDT / month"
              variant="bordered"
              className="w-full mt-1"
            />
          </div>

          {/* Additional Information */}
          <TextField fullWidth name="additionalInfo">
            <Label>Additional Information</Label>
            <TextArea
              placeholder="Anything else you want the recruiter to know..."
              rows={3}
              className="w-full"
            />
          </TextField>

          {/* Submit Button */}
          <Button
            type="submit"
            color="primary"
            className="w-full font-semibold"
          >
            <FiSend />
            Apply Now
          </Button>
        </form>
      </div>
    </div>
  );
};

export default JobApply;
