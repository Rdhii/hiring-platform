import { useState } from "react";

export const useJobOpeningForm = (onSubmit, onClose) => {
  // 🔹 Data awal form
  const initialForm = {
    jobName: "",
    jobType: "",
    jobDescription: "",
    candidatesNeeded: "",
    minSalary: "",
    maxSalary: "",
    profileRequirements: {
      fullName: "Mandatory",
      photoProfile: "Mandatory",
      gender: "Mandatory",
      domicile: "Mandatory",
      email: "Mandatory",
      phoneNumber: "Mandatory",
    },
  };

  // 🔹 State form
  const [formData, setFormData] = useState(initialForm);

  // 🔹 Tutup modal dan reset form
  const handleClose = () => {
    setFormData(initialForm);
    if (onClose) onClose();
  };

  // 🔹 Submit form
  const handleSubmit = () => {
    if (onSubmit) {
      // Data dikirim keluar ke parent (JobList, dsb)
      onSubmit(formData);
    }
    handleClose();
  };

  // 🔹 Update field tertentu
  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // 🔹 Update bagian "profileRequirements"
  const updateProfileRequirement = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      profileRequirements: {
        ...prev.profileRequirements,
        [field]: value,
      },
    }));
  };

  return {
    formData,
    setFormData,
    handleSubmit,
    handleClose,
    updateField,
    updateProfileRequirement,
  };
};
