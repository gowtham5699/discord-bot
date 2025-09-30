import { Client, Collection, GatewayIntentBits } from "discord.js";

export class CustomClient extends Client {
  public commands: Collection<any, any>;

  constructor() {
    super({ intents: [GatewayIntentBits.Guilds] });
    this.commands = new Collection();
  }
}
