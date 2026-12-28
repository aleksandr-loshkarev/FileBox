'use strict';

const DEFAULT_MAX_SIZE = 1048576;
const signature = (hex) => Buffer.from(hex.replaceAll(' ', ''), 'hex');
const fileTypes = [
  {
    type: 'PNG',
    bytes: signature('89 50 4E 47 0D 0A 1A 0A'),
    offset: 0,
    mime: 'image/png',
  },
  {
    type: 'JPEG',
    bytes: signature('FF D8 FF'),
    offset: 0,
    mime: 'image/jpeg',
  },
  {
    type: 'PDF',
    bytes: signature('25 50 44 46 2D'),
    offset: 0,
    mime: 'application/pdf',
  }
];

function detectType(buffer) {
  return fileTypes.find(({ offset, bytes }) =>
    buffer.subarray(offset, offset + bytes.length).equals(bytes)
  );
}

async function getFullChunks() {
  const chunks = [];

  for await (const chunk of process.stdin) {
    chunks.push(chunk);
  }

  return Buffer.concat(chunks);
}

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
  encode: {
    description: 'Encode a text to base64 and print it to stdout',
    run() {
      const input = process.argv[3] ?? '';
      if (input.length === 0) {
        process.stderr.write('Error: No input provided for encoding.\n');
        process.exitCode = 1;
        return;
      }
      const encoded = Buffer.from(input, 'utf-8').toString('base64');
      console.log('encoded:', encoded);
    }
  },
  decode: {
    description: 'Decode a base64 string and print it to stdout',
    run() {
      const input = process.argv[3] ?? '';
      if (input.length === 0) {
        process.stderr.write('Error: No input provided for decoding.\n');
        process.exitCode = 1;
        return;
      }
      const decoded = Buffer.from(input, 'base64').toString('utf-8');
      console.log('decoded:', decoded);
    }
  },
  size: {
    description: 'Print the length of a string an its byte size',
    run() {
      const input = process.argv[3] ?? '';
      if (input.length === 0) {
        process.stderr.write('Error: No input provided for size calculation.\n');
        process.exitCode = 1;
        return;
      }
      console.log('Length:', input.length);
      console.log('Byte size:', Buffer.byteLength(input, 'utf-8'));
    }
  },
  stat: {
    description: 'Print the size of a file in bytes',
    async run({ maxSize }) {
      const totalSize = Buffer.byteLength(await getFullChunks());
      if (totalSize > maxSize) {
        process.stderr.write(`Error: File size exceeds the maximum allowed size of ${maxSize} bytes.\n`);
        process.exitCode = 1;
        return;
      }
      console.log('File size:', totalSize, 'bytes');
    }
  },
  detect: {
    description: 'Detect the type of a file based on its content',
    async run({ maxSize }) {
      const file = await getFullChunks();
      const totalSize = Buffer.byteLength(file);
      if (totalSize > maxSize) {
        process.stderr.write(`Error: File size exceeds the maximum allowed size of ${maxSize} bytes.\n`);
        process.exitCode = 1;
        return;
      }
      const found = detectType(file);
      console.log('Type:', found ? `${found.type} (${found.mime})` : 'unknown');
    }
  }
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
    process.exitCode = 1;
    return;
  }

  commands[command].run(config);
}

try {
  main();
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
