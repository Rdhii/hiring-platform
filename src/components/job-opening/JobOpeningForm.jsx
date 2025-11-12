import { useState } from "react";
import JobOpeningInput from "./JobOpeningInput";
import JobOpeningTextarea from "./JobOpeningTextarea";
import JobOpeningSelect from "./JobOpeningSelect";
import JobOpeningSalaryFields from "./JobOpeningSalaryFields";
import ProfileRequirementSection from "./ProfileRequirementSection";

const JobOpeningForm = ({ formData, setFormData }) => {
  const [showProfileSection, setShowProfileSection] = useState(false);
  const jobTypes = [
    "Full-time",
    "Part-time",
    "Contract",
    "Freelance",
    "Internship",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex-1 overflow-y-auto px-6 py-4">
      <JobOpeningInput
        label="Job Name*"
        name="jobName"
        value={formData.jobName}
        onChange={handleChange}
        placeholder="Ex. Front End Engineer"
      />

      <JobOpeningSelect
        label="Job Type*"
        name="jobType"
        value={formData.jobType}
        options={jobTypes}
        onChange={handleChange}
      />

      <JobOpeningTextarea
        label="Job Description*"
        name="jobDescription"
        value={formData.jobDescription}
        onChange={handleChange}
        placeholder="Describe the job responsibilities..."
      />

      <JobOpeningInput
        label="Number of Candidates Needed*"
        name="candidatesNeeded"
        type="number"
        value={formData.candidatesNeeded}
        onChange={handleChange}
        placeholder="Ex. 3"
      />

      <JobOpeningSalaryFields formData={formData} handleChange={handleChange} />

      <ProfileRequirementSection
        formData={formData}
        setFormData={setFormData}
        showProfileSection={showProfileSection}
        setShowProfileSection={setShowProfileSection}
      />
    </div>
  );
};

export default JobOpeningForm;
