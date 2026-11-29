import { type Job, Worker } from "bullmq";
import logger from "../utils/logger.js";
import { sendEmail } from "../services/resend.service.js";

const mainWorkerprocessor = async (job: Job) => {
  const name = job.name;
  const data = job.data;

  switch (name) {
    case "send-contact-emails": {
      const { adminEmailPayload, replyEmailPayload } = data;

      await Promise.all([
        sendEmail(adminEmailPayload),
        sendEmail(replyEmailPayload),
      ]);

      logger.info("Contact form submission emails sent successfully");
      break;
    }

    default: {
      logger.debug(`Unidentified Job: ${name}`);
      break;
    }
  }
};

export default mainWorkerprocessor;
