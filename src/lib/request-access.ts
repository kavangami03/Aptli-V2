/** Shared rules for the Request Access form (the client form and the API route use the same checks). */

export type AccessForm = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  properties: string;
  rooms: string;
  pms: string;
};

export type AccessErrors = Partial<Record<keyof AccessForm, string>>;

export const emptyAccessForm: AccessForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  company: "",
  properties: "",
  rooms: "",
  pms: "",
};

/** Field order, used to focus the first field with an error. */
export const accessFieldOrder = Object.keys(emptyAccessForm) as (keyof AccessForm)[];

export function validateAccess(f: AccessForm): AccessErrors {
  const e: AccessErrors = {};
  if (!f.firstName.trim()) e.firstName = "Enter your first name.";
  if (!f.lastName.trim()) e.lastName = "Enter your last name.";
  if (!f.email.trim()) e.email = "Enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Enter an email like name@yourhotel.com.";
  const digits = f.phone.replace(/\D/g, "");
  if (!digits) e.phone = "Enter a phone number.";
  else if (digits.length < 7 || digits.length > 15) e.phone = "Enter a phone number with area code.";
  if (!f.company.trim()) e.company = "Enter your hotel or company name.";
  if (!f.properties) e.properties = "Choose how many properties.";
  if (!f.rooms) e.rooms = "Choose your average room count.";
  return e;
}
