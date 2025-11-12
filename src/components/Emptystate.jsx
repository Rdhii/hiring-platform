import { useState } from "react";
import JobOpeningModal from "./job-opening/JobOpeningModal";

const EmptyJob = () => {
  const [open, setOpen] = useState(false);

  const handleOpenModal = () => {
    setOpen(true);
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <img
        src="/public/Empty State.png"
        alt="Empty state illustration"
        className="w-64 h-auto select-none"
      />
      <div className="text-center">
        <p className="text-xl font-semibold text-[#404040]">
          No job openings available
        </p>
        <p className="text-[#404040] text-sm mt-1">
          Create a job opening and start a candidate process
        </p>
      </div>

      <button
        onClick={handleOpenModal}
        className="bg-[#FBC037] hover:bg-[#e1a92d] text-[#404040] font-semibold px-6 py-2.5 rounded-lg shadow-sm transition"
      >
        Create a new job
      </button>

      <JobOpeningModal isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
};

export default EmptyJob;
