export const contact = {
  eyebrow: "Open a case",
  title: "Tell us what you are seeing",
  lede: "Describe the symptoms. We will investigate the cause and recommend the right repair.",
  fileHeader: "Service request · New case file",
  stamp: "Intake",
  submitLabel: "Submit case",
  submittingLabel: "Filing…",
  successTitle: "Case received",
  successBody:
    "Your request is on file. We will review the details and follow up shortly.",
  phonePrompt: "Prefer to talk it through?",
  fields: {
    name: "Full name",
    phone: "Phone",
    email: "Email",
    city: "City / area",
    service: "Service type",
    servicePlaceholder: "Select a case type",
    message: "What are you seeing?",
    messagePlaceholder:
      "Leaking under the sink, no hot water, pressure drop — whatever the symptoms are.",
  },
  errors: {
    name: "Name is required.",
    phone: "A valid phone number is required.",
    email: "A valid email is required.",
    message: "Please describe what you are seeing.",
    submit: "Something went wrong filing the case. Please try again or call us.",
  },
} as const;
