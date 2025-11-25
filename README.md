![Discord Logo](discord.png)

# Discord Global Command Resetter

A simple Node.js script that deletes **all global application commands** for a Discord bot using the Discord API.  
Useful for removing outdated or unwanted global commands across all servers where the bot is installed

## 📌 Requirements

- Node.js v16 or higher
- Discord Bot Token
- Discord Application (Client) ID

## 📥 Installation

Install the required packages

`npm i @discordjs/rest discord-api-types`

## 🚀 Usage

1. Open the `index.js` file
2. Replace the following values
   - `BOT_TOKEN` → your **new bot token**
   - `CLIENT_ID` → your **application ID**
3. Run the script:

## ✔️ What This Script Does

- Connects to the Discord API
- Deletes **all global commands** by overwriting them with an empty array
- Discord may take a few minutes to sync the deletion across all servers

## ⚠️ Important Notes

- **Never upload your real bot token to GitHub.**
- If your token is exposed, reset it immediately
- This script only deletes **global** commands, not guild-specific ones

## 📄 License

This project is free to use and modify
