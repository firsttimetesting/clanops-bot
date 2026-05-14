const { Events } = require("discord.js");
const logger = require("../utils/logger");

module.exports = {
  name: Events.InteractionCreate,

  async execute(interaction) {
    if (!interaction.isChatInputCommand()) return;

    const command = interaction.client.commands.get(interaction.commandName);

    if (!command) {
      logger.warn(`No command matching ${interaction.commandName} was found.`);
      return;
    }

    logger.log(
      `Command used: /${interaction.commandName} by ${interaction.user.tag} in ${interaction.guild?.name || "DM"}`
    );

    try {
      await command.execute(interaction);
    } catch (error) {
      logger.error(`Command failed: /${interaction.commandName}`, error);

      if (interaction.replied || interaction.deferred) {
        await interaction.followUp({
          content: "There was an error while running this command.",
          flags: 64,
        });
      } else {
        await interaction.reply({
          content: "There was an error while running this command.",
          flags: 64,
        });
      }
    }
  },
};