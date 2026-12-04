/** Shared enquiry schema + validation, used by both the form and the API route. */

export const PROJECT_TYPES = ["Apartments", "Individual Houses", "Villas", "Commercial Buildings"] as const;

export type Enquiry = {
  name: string;
  phone: string;
  email: string;
  projectType: (typeof PROJECT_TYPES)[number] | "";
  location: string;
  budget: string;
  message: string;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const emptyEnquiry: Enquiry = { name: "", phone: "", email: "", projectType: "", location: "", budget: "", message: "" };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(raw: Partial<Record<keyof Enquiry, unknown>>): { data: Enquiry; errors: EnquiryErrors } {
  const s = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const data: Enquiry = {
    name: s(raw.name, 120),
    phone: s(raw.phone, 30),
    email: s(raw.email, 160),
    projectType: s(raw.projectType, 40) as Enquiry["projectType"],
    location: s(raw.location, 160),
    budget: s(raw.budget, 60),
    message: s(raw.message, 3000),
  };
  const errors: EnquiryErrors = {};
  if (data.name.length < 2) errors.name = "Please enter your full name.";
  const digits = data.phone.replace(/\D/g, "");
  if (!data.phone) errors.phone = "Please enter a phone number.";
  else if (digits.length < 10 || digits.length > 15 || !/^[+\d\s()-]+$/.test(data.phone)) errors.phone = "Please enter a valid phone number.";
  if (!data.email) errors.email = "Please enter an email address.";
  else if (!EMAIL.test(data.email)) errors.email = "Please enter a valid email address.";
  if (!PROJECT_TYPES.includes(data.projectType as (typeof PROJECT_TYPES)[number])) errors.projectType = "Please choose a project type.";
  if (data.location.length < 2) errors.location = "Please tell us where the project is.";
  if (data.message.length < 10) errors.message = "Please share a little about your requirements (at least 10 characters).";
  return { data, errors };
}
