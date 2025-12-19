import cron from "node-cron";
import { notifyUsers } from "./services/notifyUser.js";
import { removeUniversalAccounts } from "./services/UniversalFileAccount.js";

// Run every day at 9 AM
cron.schedule("0 9 * * *", async () => {
  console.log("Running daily automated tasks...");
  await notifyUsers();
  await removeUniversalAccounts();
});
