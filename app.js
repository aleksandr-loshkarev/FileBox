'use strict';

const app = Object.freeze({
  name: 'FileBox',
  version: '0.1.0',
  startedAt: new Date().toISOString(),
});

const commands = {
  start() {
    console.log(`${app.name} is started`);
    console.log(`${app.name}:`, app);
  },
  stop() {
    console.log(`${app.name} is stopped`);
  },
  restart() {
    commands.stop();
    commands.start();
  },
  status() {
    console.log(`${app.name} is running`);
  },
  help() {
    console.log(`Available commands: ${Object.keys(commands).join(', ')}`);
  }
};

const command = process.argv[2] ?? 'help';

if (Object.hasOwn(commands, command)) {
  commands[command]();
} else {
  console.error(`Unknown command: ${command}`);
  commands.help();
  process.exitCode = 1;
}
