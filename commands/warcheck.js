const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { getCurrentWar } = require("../services/clashApi");
const config = require("../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("warcheck")
    .setDescription("Checks current war info for a clan.")
    .addStringOption(option =>
      option
        .setName("clan_tag")
        .setDescription("Clan tag, example: #ABC123")
        .setRequired(true)
    ),

  category: "Clash",

  async execute(interaction) {
    await interaction.deferReply();

    const clanTag = interaction.options.getString("clan_tag");
    const war = await getCurrentWar(clanTag);

    const embed = new EmbedBuilder()
      .setTitle("Current War Check")
      .setColor(config.embedColor)
      .addFields(
        { name: "War State", value: war.state || "Unknown", inline: true },
        { name: "Your Clan", value: `${war.clan?.name || "Unknown"}\n${war.clan?.tag || ""}`, inline: true },
        { name: "Opponent", value: `${war.opponent?.name || "Unknown"}\n${war.opponent?.tag || ""}`, inline: true }
      )
      .setFooter({ text: config.footerText })
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
  },
};