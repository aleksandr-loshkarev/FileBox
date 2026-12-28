'use strict';

const DEFAULT_MAX_SIZE = 1048576;

function loadConfig() {
  const maxSize = Number(process.env.FILEBOX_MAX_SIZE ?? DEFAULT_MAX_SIZE);

  if (!Number.isInteger(maxSize) || maxSize <= 0) {
    throw new Error(`FILEBOX_MAX_SIZE must be a positive integer, got "${process.env.FILEBOX_MAX_SIZE}"`);
  }

  return {
    maxSize,
    debug: process.env.FILEBOX_DEBUG === 'true',
  };
}

function getMemoryUsage() {
  return (process.memoryUsage().rss / 1024 / 1024).toFixed(1) + ' MB';
}

const app = Object.freeze({
  name: 'FileBox',
  version: '0.1.0',
  startedAt: new Date().toISOString(),
});

globalThis.filebox = app;

const commands = {
  info: {
    description: 'Show version, environment and settings',
    run(config) {
      console.group('Application Info:');
      console.log(`${app.name} version ${app.version}`);
      console.log(`Started at: ${app.startedAt}`);
      console.log('Node.js version:', process.versions.node);
      console.log('Platform:', process.platform);
      console.log('Process ID:', process.pid);
      console.log('Current working directory:', process.cwd());
      console.log('Memory usage:', getMemoryUsage());
      console.log('Maximum size:', config.maxSize);
      console.log('Debug mode:', config.debug);
      console.groupEnd();
    },
  },
  help: {
    description: 'Show the list of available commands',
    run() {
      console.log('Available commands:');
      for (const [name, { description }] of Object.entries(commands)) {
        console.log(`  ${name.padEnd(10)}${description}`);
      }
    },
  },
  watch: {
    description: 'Print memory usage every 2 seconds (Ctrl+C to stop)',
    run() {
      const timer = setInterval(() => {
        console.log('Memory usage:', getMemoryUsage());
      }, 2000);

      process.on('SIGINT', () => {
        clearInterval(timer);
        const uptime = ((Date.now() - new Date(app.startedAt).getTime()) / 1000).toFixed(0);
        console.log(`Stopped after ${uptime} s`);
      });
    },
  },
};

function main() {
  const command = process.argv[2] ?? 'help';
  const config = loadConfig();

  if (config.debug) {
    console.error(`[debug] command: ${command}`);
  }

  if (!Object.hasOwn(commands, command)) {
    process.stderr.write(`Unknown command: ${command}\n`);
    process.stderr.write('Run "node app.js help" to see available commands.\n');
    commands.help.run();
    process.exitCode = 1;
    return;
  }

  commands[command].run(config);
}

try {
  main();
} catch (error) {
  console.error(`Error: ${error.message}`);
  commands.help.run();
  process.exitCode = 1;
}
