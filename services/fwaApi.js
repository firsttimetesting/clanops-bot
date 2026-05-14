const axios = require("axios");

const FWA_BASE_URL = "https://cc.fwafarm.com/cc_n";

function cleanTag(tag) {
  return tag.replace("#", "").toUpperCase().trim();
}

async function lookupClanByTag(clanTag) {
  const cleanedTag = cleanTag(clanTag);

  const response = await axios.get(`${FWA_BASE_URL}/clan.php`, {
    params: {
      tag: cleanedTag,
    },
  });

  return response.data;
}

module.exports = {
  lookupClanByTag,
};