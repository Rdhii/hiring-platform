import { X } from "lucide-react";

const JobOpeningHeader = ({ onClose }) => (
  <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
    <h2 className="text-xl font-semibold text-gray-800">Job Opening</h2>
    <button
      onClick={onClose}
      className="text-gray-400 hover:text-gray-600 transition-colors"
    >
      <X size={24} />
    </button>
  </div>
);

export default JobOpeningHeader;
