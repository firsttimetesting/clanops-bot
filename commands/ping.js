const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Replies with Pong!"),
    
  category: "Utility",

  async execute(interaction) {
    await interaction.reply("Pong!");
  },
};