'use strict';

module.exports = {
  description: 'Decode a base64 string and print it to stdout',
  run() {
    const input = process.argv[3] ?? '';
    if (input.length === 0) {
      process.stderr.write('Error: No input provided for decoding.\n');
      process.exitCode = 1;
      return;
    }
    const decoded = Buffer.from(input, 'base64').toString('utf-8');
    console.log(decoded);
  }
};
