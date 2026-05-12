const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("server")
    .setDescription("Shows information about the server."),
    
  category: "Utility",

  async execute(interaction) {
    const { guild } = interaction;

    await interaction.reply({
      content:
        `**Server Name:** ${guild.name}\n` +
        `**Total Members:** ${guild.memberCount}\n` +
        `**Server ID:** ${guild.id}`,
    });
  },
};