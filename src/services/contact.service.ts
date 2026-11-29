import logger from "../utils/logger.js";
import env from "../config/index.js";
import type { ContactForm } from "../utils/validations/contactform.js";
import {
  contactFormTemplate,
  contactFormReplyTemplate,
} from "../utils/templates/contact.js";
import mainQueue from "../queue/main.queue.js";

/* Send contact form submission to admin */
export async function processContactFormMessage(data: ContactForm) {
  const adminEmailPayload = {
    from: `Mail Bridge <message@bulushamnu.com>`,
    to: [env.ADMIN_EMAIL],
    replyTo: data.email,
    subject: `New Contact Form Submission from ${data.name}`,
    html: contactFormTemplate(data),
  };

  const replyEmailPayload = {
    from: "Hamnu Bulus Madu <no-reply@bulushamnu.com>",
    to: [data.email],
    subject: "Thanks for reaching out!",
    html: contactFormReplyTemplate(data),
  };

  await mainQueue.add("send-contact-emails", {
    adminEmailPayload,
    replyEmailPayload,
  });

  logger.info("Contact form submission scheduled for email delivery", {
    name: data.name,
    email: data.email,
  });
}
