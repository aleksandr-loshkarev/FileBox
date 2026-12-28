'use strict';

const app = Object.freeze({
  name: 'FileBox',
  version: '0.1.0',
  startedAt: new Date().toISOString(),
});

globalThis.filebox = app;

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
  info() {
    console.log(`${app.name} version ${app.version}`);
    console.log(`Started at: ${app.startedAt}`);
    console.log('Node.js version:', process.versions.node);
    console.log('Platform:', process.platform);
    console.log('Process ID:', process.pid);
    console.log('Current working directory:', process.cwd());
    console.log('Usage memory in Mb:', (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(1) + ' MB');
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
