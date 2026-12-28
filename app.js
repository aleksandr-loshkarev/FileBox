'use strict';

const DEFAULT_MAX_SIZE = 1048576;

function loadConfig() {
  const maxSize = Number(process.env.FILEBOX_MAX_SIZE ?? DEFAULT_MAX_SIZE);

  if (!Number.isInteger(maxSize) || maxSize <= 0) {
    throw new Error(`FILEBOX_MAX_SIZE must be a positive integer, got "${process.env.FILEBOX_MAX_SIZE}"`);
  }

  return { maxSize, debug: process.env.FILEBOX_DEBUG === 'true' };
}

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
  info(config) {
    console.log(`${app.name} version ${app.version}`);
    console.log(`Started at: ${app.startedAt}`);
    console.log('Node.js version:', process.versions.node);
    console.log('Platform:', process.platform);
    console.log('Process ID:', process.pid);
    console.log('Current working directory:', process.cwd());
    console.log('Usage memory in Mb:', (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(1) + ' MB');
    console.log('Maximum size:', config.maxSize);
    console.log('Debug mode:', config.debug);
  },
  help() {
    console.log(`Available commands: ${Object.keys(commands).join(', ')}`);
  },
  watch() {
    const timer = setInterval(() => {
      console.log('Usage memory in Mb:', (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(1) + ' MB');
    }, 2000);

    process.on('SIGINT', () => {
      clearInterval(timer);
      const uptime = ((Date.now() - new Date(app.startedAt).getTime()) / 1000).toFixed(0);
      console.log(`Stopped after ${uptime} s`);
      process.exit();
    });
  }
};

function main() {
  const command = process.argv[2] ?? 'help';
  const config = loadConfig();

  if (config.debug) {
    console.error(`[debug] command: ${command}`);
  }

  if (!Object.hasOwn(commands, command)) {
    console.error(`Unknown command: ${command}`);
    commands.help();
    process.exitCode = 1;
    return;
  }

  commands[command](config);
}

try {
  main();
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
