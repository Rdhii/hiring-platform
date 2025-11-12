const JobOpeningFooter = ({ onClose, onSubmit }) => (
  <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200">
    <button
      onClick={onClose}
      className="px-6 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
    >
      Cancel
    </button>
    <button
      onClick={onSubmit}
      className="px-6 py-2 text-sm font-medium text-white bg-teal-500 rounded-md hover:bg-teal-600 transition-colors"
    >
      Publish Job
    </button>
  </div>
);

export default JobOpeningFooter;
