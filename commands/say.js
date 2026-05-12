const {
  SlashCommandBuilder,
  PermissionFlagsBits,
} = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("say")
    .setDescription("Make the bot say something.")
    .addStringOption(option =>
      option
        .setName("message")
        .setDescription("The message you want the bot to say.")
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  category: "Admin",

  async execute(interaction) {
    const message = interaction.options.getString("message");

    await interaction.reply({
      content: "Message sent.",
      flags: 64,
    });

    await interaction.channel.send(message);
  },
};