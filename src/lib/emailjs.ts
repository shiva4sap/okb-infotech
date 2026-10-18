import emailjs from "@emailjs/browser";

export interface LeadFormData {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  packageType: string;
  message: string;
}

interface EmailJSConfig {
  serviceId: string;
  publicKey: string;
  internalTemplateId: string;
  autoreplyTemplateId: string;
}

function getEmailJSConfig(): EmailJSConfig {
  const config: Record<string, string | undefined> = {
    VITE_EMAILJS_SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID,
    VITE_EMAILJS_PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    VITE_EMAILJS_INTERNAL_TEMPLATE_ID: import.meta.env.VITE_EMAILJS_INTERNAL_TEMPLATE_ID,
    VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID: import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID,
  };

  const missingVariables = Object.entries(config)
    .filter(([, value]) => !value)
    .map(([name]) => name);

  if (missingVariables.length > 0) {
    console.error("EmailJS configuration is missing required variables:", missingVariables);
    throw new Error("EmailJS is not configured");
  }

  return {
    serviceId: config.VITE_EMAILJS_SERVICE_ID as string,
    publicKey: config.VITE_EMAILJS_PUBLIC_KEY as string,
    internalTemplateId: config.VITE_EMAILJS_INTERNAL_TEMPLATE_ID as string,
    autoreplyTemplateId: config.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID as string,
  };
}

export async function sendInternalLead(lead: LeadFormData): Promise<void> {
  const { serviceId, publicKey, internalTemplateId } = getEmailJSConfig();
  await emailjs.send(serviceId, internalTemplateId, { ...lead }, publicKey);
}

export async function sendCustomerAutoReply(lead: LeadFormData): Promise<void> {
  const { serviceId, publicKey, autoreplyTemplateId } = getEmailJSConfig();
  await emailjs.send(serviceId, autoreplyTemplateId, { ...lead }, publicKey);
}