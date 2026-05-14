const {
  SlashCommandBuilder,
  EmbedBuilder,
} = require("discord.js");

const config = require("../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("help")
    .setDescription("Shows the list of bot commands."),

  category: "Utility",

  async execute(interaction) {
    const commands = interaction.client.commands;

    const categories = {};

    commands.forEach(command => {
      const category = command.category || "Other";

      if (!categories[category]) {
        categories[category] = [];
      }

      categories[category].push(`/${command.data.name}`);
    });

    const helpEmbed = new EmbedBuilder()
      .setTitle("ClanOps Commands")
      .setDescription("Here are the available bot commands.")
      .setColor(config.embedColor)
      .setFooter({ text: config.footerText })
      .setTimestamp();

    for (const category in categories) {
      helpEmbed.addFields({
        name: category,
        value: categories[category].join("\n"),
      });
    }

    await interaction.reply({
      embeds: [helpEmbed],
      flags: 64,
    });
  },
};