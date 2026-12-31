import { loadConfig } from './config.js';
import commands from './commands/index.js';

async function main() {
  const command = process.argv[2] ?? 'help';
  const config = loadConfig();

  if (config.debug) {
    console.error(`[debug] command: ${command}`);
  }

  if (!Object.hasOwn(commands, command)) {
    process.stderr.write(`Unknown command: ${command}\n`);
    process.stderr.write('Run "node app.js help" to see available commands.\n');
    process.exitCode = 1;
    return;
  }

  const module = await commands[command]();
  await module.default.run({ ...config, commands });
}

if (import.meta.main) {
  main().catch((error) => {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
  });
}
