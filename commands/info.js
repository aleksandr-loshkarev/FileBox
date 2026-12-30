'use strict';

const { app } = require('../app-info');
const { getMemoryUsage } = require('../lib/memory');

module.exports = {
  description: 'Show version, environment and settings',
  async run(config) {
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
};
