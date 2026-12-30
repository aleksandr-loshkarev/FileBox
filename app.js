'use strict';

const { loadConfig } = require('./config');
const commands = require('./commands');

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

  await commands[command].run({ ...config, commands });
}

if (require.main === module) {
  main().catch((error) => {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
  });
}
