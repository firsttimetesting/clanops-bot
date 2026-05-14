const { Events } = require("discord.js");
const logger = require("../utils/logger");
const {
  loadCacheFromDisk,
  refreshFwaList,
} = require("../services/fwaCache");
const { startFwaScheduler } = require("../services/fwaScheduler");

module.exports = {
  name: Events.ClientReady,
  once: true,

  async execute(client) {
    logger.log(`Bot is online as ${client.user.tag}`);

    try {
      loadCacheFromDisk();
      await refreshFwaList();
      startFwaScheduler();
    } catch (error) {
      logger.error("[FWA] Startup refresh failed. Bot will continue running.", error);
    }
  },
};