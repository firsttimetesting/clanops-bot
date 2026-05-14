const cron = require("node-cron");
const { refreshFwaList } = require("./fwaCache");
const logger = require("../utils/logger");

function startFwaScheduler() {
  cron.schedule("0 */2 * * *", async () => {
    try {
      logger.log("[FWA] Scheduled cache refresh started.");
      await refreshFwaList();
      logger.log("[FWA] Scheduled cache refresh completed.");
    } catch (error) {
      logger.error("[FWA] Scheduled cache refresh failed.", error);
    }
  });

  logger.log("[FWA] Scheduler started. Refresh interval: every 2 hours.");
}

module.exports = {
  startFwaScheduler,
};