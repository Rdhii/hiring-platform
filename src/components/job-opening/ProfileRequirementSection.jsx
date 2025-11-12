import React from "react";
import ProfileRequirementRow from "./ProfileRequirementRow";

const ProfileRequirementSection = ({ formData, setFormData }) => {
  return (
    <div className="mb-6 border border-gray-200 rounded-lg">
      {/* Header tanpa tombol collapse */}
      <div className="w-full px-4 py-3 bg-gray-50 rounded-t-lg border-b border-gray-200">
        <span className="text-sm font-medium text-gray-700">
          Minimum Profile Information Required
        </span>
      </div>

      {/* Selalu terbuka */}
      <div className="px-4 py-2 bg-white">
        {[
          ["Full Name", "fullName"],
          ["Photo Profile", "photoProfile"],
          ["Gender", "gender"],
          ["Domicile", "domicile"],
          ["Email", "email"],
          ["Phone Number", "phoneNumber"],
          ["LinkedIn Link", "linkedInLink"],
          ["Date of Birth", "dateOfBirth"],
        ].map(([label, field]) => (
          <ProfileRequirementRow
            key={field}
            label={label}
            field={field}
            formData={formData}
            setFormData={setFormData}
          />
        ))}
      </div>
    </div>
  );
};

export default ProfileRequirementSection;
