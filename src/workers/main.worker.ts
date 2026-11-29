import { type Job, Worker } from "bullmq";
import logger from "../utils/logger.js";
import { sendEmail } from "../services/resend.service.js";
import { updateIdempotencyKeyStatus } from "../services/idempotency.service.js";
import {
  retrieveAndDownloadAttachments,
  retrieveEmail,
} from "../services/resend.service.js";
import { type CreateEmailOptions } from "resend";
import env from "../config/index.js";
import type { ContactForm } from "../utils/validations/contactform.js";
import {
  contactFormTemplate,
  contactFormReplyTemplate,
} from "../utils/templates/contact.js";

/* Main Worker Processor */
const mainWorkerProcessor = async (job: Job) => {
  const name = job.name;
  const data = job.data;

  switch (name) {
    case "send-contact-emails": {
      const body: ContactForm = data;

      const adminEmailPayload = {
        from: `Mail Bridge <message@bulushamnu.com>`,
        to: [env.ADMIN_EMAIL],
        replyTo: body.email,
        subject: `New Contact Form Submission from ${body.name}`,
        html: contactFormTemplate(data),
      };

      const replyEmailPayload = {
        from: "Hamnu Bulus Madu <no-reply@bulushamnu.com>",
        to: [body.email],
        subject: "Thanks for reaching out!",
        html: contactFormReplyTemplate(data),
      };

      await Promise.all([
        sendEmail(adminEmailPayload),
        sendEmail(replyEmailPayload),
      ]);

      logger.info("Contact form submission emails sent successfully");
      break;
    }

    case "forward-email": {
      const { emailId } = data;

      const email = await retrieveEmail(emailId);
      const attachments = await retrieveAndDownloadAttachments(emailId);

      const emailPayload: CreateEmailOptions = {
        from: "Mail Bridge <message@bulushamnu.com>",
        to: [env.ADMIN_EMAIL],
        replyTo: email.from,
        subject: email.subject,
        headers: {
          ...email.headers,
          "X-Forwarded-By": "Mail Bridge API",
        },
        text: email.text || "",
        attachments: attachments,
      };

      if (email.html) emailPayload.html = email.html;

      logger.info(`Forwarding email with ID: ${emailId} to the admin...`);

      await sendEmail(emailPayload);
      await updateIdempotencyKeyStatus(emailId, "succeeded");

      logger.info("Email forwarded successfully");
      break;
    }

    default: {
      logger.debug(`Unidentified Job: ${name}`);
      break;
    }
  }
};

export default mainWorkerProcessor;
