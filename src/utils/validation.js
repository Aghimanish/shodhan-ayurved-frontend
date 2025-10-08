// Form validation utilities
export const validateName = (name) => {
  const trimmedName = name ? name.trim() : '';
  if (!trimmedName || trimmedName.length === 0) {
    return "Name is required";
  }
  if (trimmedName.length < 2) {
    return "Name must be at least 2 characters long";
  }
  if (trimmedName.length > 50) {
    return "Name must be less than 50 characters";
  }
  // Check for only letters and spaces
  if (!/^[a-zA-Z\s]+$/.test(trimmedName)) {
    return "Name can only contain letters and spaces";
  }
  return "";
};

export const validatePhone = (phone) => {
  const trimmedPhone = phone ? phone.trim() : '';
  if (!trimmedPhone || trimmedPhone.length === 0) {
    return "Phone number is required";
  }
  
  // Remove all non-digit characters
  const cleaned = trimmedPhone.replace(/\D/g, '');
  
  // Check if it's a valid Indian phone number (10 digits)
  if (cleaned.length !== 10) {
    return "Please enter a valid 10-digit phone number";
  }
  
  // Check if it starts with valid digits (6-9)
  if (!/^[6-9]/.test(cleaned)) {
    return "Phone number must start with 6, 7, 8, or 9";
  }
  
  return "";
};

export const validateDescription = (description, isRequired = false) => {
  const trimmedDescription = description ? description.trim() : '';
  if (isRequired && (!description || trimmedDescription.length === 0)) {
    return "Description is required";
  }
  
  if (description && trimmedDescription.length > 500) {
    return "Description must be less than 500 characters";
  }
  
  return "";
};

export const validateDate = (date) => {
  if (!date) {
    return "Date is required";
  }
  
  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Reset time to compare only dates
  
  if (selectedDate < today) {
    return "Please select a future date";
  }
  
  // Check if date is more than 3 months in the future
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 3);
  
  if (selectedDate > maxDate) {
    return "Please select a date within the next 3 months";
  }
  
  return "";
};

export const formatPhoneNumber = (phone) => {
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');
  
  // Format as XXX-XXX-XXXX for display
  if (cleaned.length === 10) {
    return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
  }
  
  return cleaned;
};

export const sanitizeInput = (input) => {
  if (!input) return '';
  
  // Remove potentially harmful characters but don't trim to preserve spaces during typing
  return input
    .replace(/[<>]/g, ''); // Remove < and > to prevent basic XSS
};

export const sanitizeAndTrimInput = (input) => {
  if (!input) return '';
  
  // Remove potentially harmful characters and trim for final validation
  return input
    .replace(/[<>]/g, '') // Remove < and > to prevent basic XSS
    .trim();
};

export const trimFormData = (formData) => {
  const trimmedData = {};
  for (const [key, value] of Object.entries(formData)) {
    trimmedData[key] = typeof value === 'string' ? value.trim() : value;
  }
  return trimmedData;
};