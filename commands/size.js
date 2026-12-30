'use strict';

module.exports = {
  description: 'Print the length of a string and its byte size',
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
};
