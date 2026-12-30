'use strict';

const { readStdin } = require('../lib/read-stdin');
const { detectType } = require('../lib/detect-type');

module.exports = {
  description: 'Detect the type of a file based on its content',
  async run({ maxSize }) {
    const file = await readStdin(maxSize);
    const found = detectType(file);
    console.log('Type:', found ? `${found.type} (${found.mime})` : 'unknown');
  },
};
