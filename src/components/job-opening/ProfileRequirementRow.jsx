import React, { useContext, createContext } from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";

// Utility helper untuk merge className
function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

// ===============================
//  ToggleGroup & ToggleGroupItem
// ===============================

const ToggleGroupContext = createContext({
  size: "default",
  variant: "default",
  spacing: 0,
});

function ToggleGroup({
  className,
  variant,
  size,
  spacing = 0,
  children,
  ...props
}) {
  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      style={{ "--gap": spacing }}
      className={cn("flex items-center gap-2", className)}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size, spacing }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  );
}

function ToggleGroupItem({ className, children, ...props }) {
  const context = useContext(ToggleGroupContext);

  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      data-variant={context.variant}
      data-size={context.size}
      data-spacing={context.spacing}
      className={cn(
        // ukuran dan bentuk tombol
        "px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 focus:outline-none",
        // tampilan default (tidak dipilih)
        "bg-white text-gray-600 border-gray-300 hover:border-gray-400",
        // tampilan saat dipilih
        "data-[state=on]:text-[#00A5A5] data-[state=on]:border-[#00A5A5] data-[state=on]:bg-[#E6F9F9]",
        className
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  );
}

// ===============================
//  ProfileRequirementRow
// ===============================

const ProfileRequirementRow = ({ label, field, formData, setFormData }) => {
  const currentValue = formData.profileRequirements[field]?.toLowerCase();

  const handleChange = (val) => {
    if (!val) return;
    setFormData((prev) => ({
      ...prev,
      profileRequirements: {
        ...prev.profileRequirements,
        [field]: val.charAt(0).toUpperCase() + val.slice(1),
      },
    }));
  };

  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100">
      <span className="text-sm text-gray-700">{label}</span>

      <ToggleGroup
        type="single"
        value={currentValue}
        onValueChange={handleChange}
        variant="outline"
        spacing={2}
        size="sm"
        className="justify-end"
      >
        <ToggleGroupItem value="mandatory" aria-label="Mandatory">
          Mandatory
        </ToggleGroupItem>
        <ToggleGroupItem value="optional" aria-label="Optional">
          Optional
        </ToggleGroupItem>
        <ToggleGroupItem value="off" aria-label="Off">
          Off
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
};

export default ProfileRequirementRow;
