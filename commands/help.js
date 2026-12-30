'use strict';

module.exports = {
  description: 'Show the list of available commands',
  async run({commands}) {
    console.log('Available commands:');
    for (const [name, { description }] of Object.entries(commands)) {
      console.log(`  ${name.padEnd(10)}${description}`);
    }
  },
};
