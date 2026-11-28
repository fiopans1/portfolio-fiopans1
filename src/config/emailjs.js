const {
  VITE_EMAILJS_SERVICE_ID,
  VITE_EMAILJS_TEMPLATE_ID,
  VITE_EMAILJS_PUBLIC_KEY,
} = import.meta.env;

/**
 * EmailJS values are safe to expose in the client. Environment variables make
 * it possible to swap credentials without touching component code.
 */
export const emailjsConfig = {
  serviceId: VITE_EMAILJS_SERVICE_ID ?? "service_jrdyzxj",
  templateId: VITE_EMAILJS_TEMPLATE_ID ?? "template_86p21xp",
  publicKey: VITE_EMAILJS_PUBLIC_KEY ?? "DZRqg7h4i7eGa_52g",
};
