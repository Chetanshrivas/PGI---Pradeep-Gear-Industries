export type Inquiry = {
  name: string;
  company: string;
  phone: string;
  email: string;
  requirement: string;
  message: string;
};
export function validateInquiry(data: Inquiry) {
  const errors: Partial<Record<keyof Inquiry, string>> = {};
  if (!data.name.trim()) errors.name = "Please enter your full name.";
  if (!data.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
    errors.email = "Please enter a valid email address.";
  if (data.phone.replace(/\D/g, "").length < 7) errors.phone = "Please enter a valid phone number.";
  if (!data.requirement.trim())
    errors.requirement = "Please describe your product or machinery requirement.";
  if (!data.message.trim()) errors.message = "Please add a message about your project.";
  return errors;
}
export function inquiryText(d: Inquiry) {
  return `PGI manufacturing inquiry\n\nName: ${d.name}\nCompany: ${d.company || "Not provided"}\nPhone: ${d.phone}\nEmail: ${d.email}\nRequirement: ${d.requirement}\n\n${d.message}`;
}
