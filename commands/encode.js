'use strict';

module.exports = {
  description: 'Encode a text to base64 and print it to stdout',
  async run() {
    const input = process.argv[3] ?? '';
    if (input.length === 0) {
      process.stderr.write('Error: No input provided for encoding.\n');
      process.exitCode = 1;
      return;
    }
    const encoded = Buffer.from(input, 'utf-8').toString('base64');
    console.log(encoded);
  }
};
