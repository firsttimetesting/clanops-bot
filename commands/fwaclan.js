const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { findClanInFwaCache } = require("../services/fwaCache");
const config = require("../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("fwaclan")
    .setDescription("Checks a clan tag against the cached FWA public clan list.")
    .addStringOption(option =>
      option
        .setName("clan_tag")
        .setDescription("Clan tag, example: #2QGYJJYUV")
        .setRequired(true)
    ),

  category: "FWA",

  async execute(interaction) {
    await interaction.deferReply();

    const clanTag = interaction.options.getString("clan_tag");
    const result = await findClanInFwaCache(clanTag);

    const updatedText = result.lastUpdatedAt
      ? `<t:${Math.floor(result.lastUpdatedAt.getTime() / 1000)}:R>`
      : "Unknown";

    const embed = new EmbedBuilder()
      .setTitle("FWA Clan Check")
      .setColor(result.found ? 0x57f287 : 0xfee75c)
      .addFields(
        { name: "Clan Tag", value: result.tag, inline: true },
        { name: "Found", value: result.found ? "Yes" : "No", inline: true },
        { name: "Cache Updated", value: updatedText, inline: true },
        { name: "Source", value: result.source },
        { name: "Note", value: result.note }
      )
      .setFooter({ text: config.footerText })
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
  },
};