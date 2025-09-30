import { REST, Routes, Collection } from "discord.js";
import * as dotenv from "dotenv";
dotenv.config();
import fs from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const commands: any = [];
const foldersPath = path.join(__dirname, "src/commands");
const commandFolders = fs.readdirSync(foldersPath);

for (const folder of commandFolders) {
  const commandsPath = path.join(foldersPath, folder);
  const commandFiles = fs
    .readdirSync(commandsPath)
    .filter((file: string) => file.endsWith(".ts"));

  for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const commandModule = await import(pathToFileURL(filePath).href);
    const command = commandModule.default;

    if ("data" in command && "execute" in command) {
      commands.push(command.data.toJSON());
    } else {
      console.log(
        `[WARNING]  The command at ${filePath} is missing a required "data" or "execute" property.`
      );
    }
  }

  const token = process.env.DISCORD_BOT_TOKEN;
  if (!token) {
    throw new Error("DISCORD_BOT_TOKEN is not defined");
  }
  const clientId = process.env.CLIENT_ID;
  if (!clientId) {
    throw new Error("DISCORD_BOT_TOKEN is not defined");
  }
  const guildId = process.env.GUILD_ID;
  if (!guildId) {
    throw new Error("DISCORD_BOT_TOKEN is not defined");
  }

  const rest = new REST().setToken(token);

  (async () => {
    try {
      console.log(
        `Starting refreshing ${commands.length} application (/) commands`
      );

      const data: any = await rest.put(Routes.applicationCommands(clientId), {
        body: commands,
      });
      console.log(
        `Successfully reloaded ${data.length} application (/) commands.`
      );
    } catch (error) {
      console.error(error);
    }
  })();
}
