import React from "react";

const JobOpeningSalaryFields = ({ formData, handleChange }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-2">
      Job Salary
    </label>
    <div className="grid grid-cols-2 gap-4">
      {["minSalary", "maxSalary"].map((field, i) => (
        <div key={field}>
          <label className="block text-xs text-gray-500 mb-1">
            {i === 0 ? "Minimum Estimated Salary" : "Maximum Estimated Salary"}
          </label>
          <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
            <span className="text-gray-600 mr-2">Rp</span>
            <input
              type="text"
              name={field}
              value={formData[field]}
              onChange={handleChange}
              placeholder={i === 0 ? "7,000,000" : "9,000,000"}
              className="w-full focus:outline-none"
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default JobOpeningSalaryFields;
