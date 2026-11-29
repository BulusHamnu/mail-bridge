import { Queue } from "bullmq";
import env from "../config/index.js";

const connection = env.REDIS_CONNECTION;

/* Main queue */
const mainQueue = new Queue("main-queue", {
  prefix: "mailbridge-app",
  connection,
  defaultJobOptions: {
    removeOnComplete: {
      count: 10,
    },
    removeOnFail: {
      count: 25,
    },
  },
});

export default mainQueue;
