import { useState } from "react";
import * as validStaffService from "../services/validStaffService";
import type { Employee } from "../types/Employee";
import type { Role } from "../types/Role";

type FormType = "employee" | "role";

interface UseEntryFormResult<T> {
  formData: T;
  errors: Map<string, string>;
  handleChange: (field: keyof T, value: string) => void;
  handleSubmit: () => boolean;
  resetForm: () => void;
}

/**
 * useEntryForm() - Custom Hook
 * Handles the logic of forms for Employee and Role creation.
 * Uses validStaffService for validation and tracks local form state + errors.
 */
export function useEntryForm<T extends Employee | Role>(
  initialData: T,
  formType: FormType
): UseEntryFormResult<T> {
  const [formData, setFormData] = useState<T>(initialData);
  const [errors, setErrors] = useState<Map<string, string>>(new Map());

  // Update specific form field value
  const handleChange = (field: keyof T, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Reset form state
  const resetForm = () => {
    setFormData(initialData);
    setErrors(new Map());
  };

  // Validate data via the service layer
  const handleSubmit = () => {
    let validationResult:
      | ReturnType<typeof validStaffService.validateEmployee>
      | ReturnType<typeof validStaffService.validateRole>;

    if (formType === "employee") {
      validationResult = validStaffService.validateEmployee(formData as Employee);
    } else {
      validationResult = validStaffService.validateRole(formData as Role);
    }

    setErrors(validationResult.errors);
    return validationResult.isValid;
  };

  return {
    formData,
    errors,
    handleChange,
    handleSubmit,
    resetForm,
  };
}