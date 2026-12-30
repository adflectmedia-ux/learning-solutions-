// Validation constants synced verbatim with firebase-blueprint.json
export const ENQUIRY_LIMITS = {
  name: { min: 2, max: 100 },
  phone: {
    min: 7,
    max: 20,
    pattern: /^[0-9+\-\s()]{7,20}$/,
  },
  email: {
    min: 5,
    max: 120,
    pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  },
  interestedCourse: { min: 2, max: 100 },
  message: { min: 0, max: 1000 },
  adminNotes: { min: 0, max: 1000 },
} as const;

export type EnquiryStatus = 'new' | 'contacted' | 'enrolled' | 'archived';

export interface EnquiryInput {
  name: string;
  phone: string;
  email: string;
  interestedCourse: string;
  message: string;
}

export interface EnquiryValidationErrors {
  name?: string;
  phone?: string;
  email?: string;
  interestedCourse?: string;
  message?: string;
}

export function validateEnquiryInput(input: EnquiryInput): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};
  const name = input.name.trim();
  const phone = input.phone.trim();
  const email = input.email.trim();
  const course = input.interestedCourse.trim();
  const message = input.message.trim();

  if (name.length < ENQUIRY_LIMITS.name.min) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  } else if (name.length > ENQUIRY_LIMITS.name.max) {
    errors.name = `Name must be under ${ENQUIRY_LIMITS.name.max} characters.`;
  }

  if (phone.length < ENQUIRY_LIMITS.phone.min || !ENQUIRY_LIMITS.phone.pattern.test(phone)) {
    errors.phone = 'Enter a valid phone or WhatsApp number (7–20 digits).';
  }

  if (email.length < ENQUIRY_LIMITS.email.min || !ENQUIRY_LIMITS.email.pattern.test(email)) {
    errors.email = 'Enter a valid email address.';
  } else if (email.length > ENQUIRY_LIMITS.email.max) {
    errors.email = `Email must be under ${ENQUIRY_LIMITS.email.max} characters.`;
  }

  if (course.length < ENQUIRY_LIMITS.interestedCourse.min) {
    errors.interestedCourse = 'Please select a course or consultation option.';
  } else if (course.length > ENQUIRY_LIMITS.interestedCourse.max) {
    errors.interestedCourse = 'Course selection is too long.';
  }

  if (message.length > ENQUIRY_LIMITS.message.max) {
    errors.message = `Message must be under ${ENQUIRY_LIMITS.message.max} characters.`;
  }

  return errors;
}

export function sanitizeEnquiryPayload(input: EnquiryInput): EnquiryInput {
  return {
    name: input.name.trim().slice(0, ENQUIRY_LIMITS.name.max),
    phone: input.phone.trim().slice(0, ENQUIRY_LIMITS.phone.max),
    email: input.email.trim().toLowerCase().slice(0, ENQUIRY_LIMITS.email.max),
    interestedCourse: input.interestedCourse.trim().slice(0, ENQUIRY_LIMITS.interestedCourse.max),
    message: input.message.trim().slice(0, ENQUIRY_LIMITS.message.max),
  };
}
