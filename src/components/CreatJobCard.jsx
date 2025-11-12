import { useState } from "react";
import JobOpeningModal from "./job-opening/JobOpeningModal";

const CreateJobCard = () => {
  const [open, setOpen] = useState(false);

  const handleOpenModal = () => {
    setOpen(true);
  };

  return (
    <div className="col-span-1 h-42 p-6 bg-[url('/create-job-card.png')] rounded-2xl bg-cover bg-no-repeat bg-center">
      <div className="mb-6">
        <p className="text-lg font-semibold text-[#E0E0E0]">
          Recruit the best candidates
        </p>
        <p className="text-sm text-[#FFFFFF]">
          Create jobs, invite, and hire with ease
        </p>
      </div>

      {/* Custom Button langsung di file ini */}
      <button
        onClick={handleOpenModal}
        className="mt-6 bg-[#01959F] hover:bg-[#00859F] text-white font-semibold py-2.5 w-full rounded-lg shadow-sm transition"
      >
        Create a new job
      </button>

      {/* Modal */}
      <JobOpeningModal isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
};

export default CreateJobCard;
