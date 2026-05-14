const axios = require("axios");

const clashClient = axios.create({
  baseURL: "https://api.clashofclans.com/v1",
  headers: {
    Authorization: `Bearer ${process.env.COC_API_TOKEN}`,
  },
});

async function getCurrentWar(clanTag) {
  const encodedTag = encodeURIComponent(clanTag);

  const response = await clashClient.get(`/clans/${encodedTag}/currentwar`);

  return response.data;
}

module.exports = {
  getCurrentWar,
};