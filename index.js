/*
discord-global-command-resetter
Install the following packages:
npm i @discordjs/rest discord-api-types
*/

const { REST } = require("@discordjs/rest");
const { Routes } = require("discord-api-types/v10");

const BOT_TOKEN = "BOT_TOKEN_HERE";
const CLIENT_ID = "APPLICATION_ID_HERE";

const rest = new REST({ version: "10" }).setToken(BOT_TOKEN);

(async () => {
  try {
    console.log("Deleting all global application commands...");

    await rest.put(Routes.applicationCommands(CLIENT_ID), { body: [] });

    console.log("All global commands have been deleted successfully.");
  } catch (err) {
    console.error("An error occurred:", err);
  }
})();
