'use strict';

const { app } = require('../app-info');
const { getMemoryUsage } = require('../lib/memory');

module.exports = {
  description: 'Print memory usage every 2 seconds (Ctrl+C to stop)',
  async run() {
    const timer = setInterval(() => {
      console.log('Memory usage:', getMemoryUsage());
    }, 2000);

    process.on('SIGINT', () => {
      clearInterval(timer);
      const uptime = ((Date.now() - new Date(app.startedAt).getTime()) / 1000).toFixed(0);
      console.log(`Stopped after ${uptime} s`);
    });
  },
};
