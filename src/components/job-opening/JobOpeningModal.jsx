import React from "react";
import JobOpeningHeader from "./JobOpeningHeader";
import JobOpeningForm from "./JobOpeningForm";
import JobOpeningFooter from "./JobOpeningFooter";
import { useJobOpeningForm } from "../useJobOpening";
import { useJobStore } from "../store/jobStore"; // 🔹 Tambahkan ini

const JobOpeningModal = ({ isOpen, onClose }) => {
  const addJob = useJobStore((state) => state.addJob); // 🔹 Ambil fungsi dari store
  const { formData, setFormData, handleSubmit, handleClose } =
    useJobOpeningForm(addJob, onClose); // 🔹 Gunakan addJob sebagai onSubmit

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col z-50">
        <JobOpeningHeader onClose={handleClose} />
        <JobOpeningForm formData={formData} setFormData={setFormData} />
        <JobOpeningFooter onClose={handleClose} onSubmit={handleSubmit} />
      </div>
    </div>
  );
};

export default JobOpeningModal;
