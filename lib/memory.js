'use strict';

function getMemoryUsage() {
  return (process.memoryUsage().rss / 1024 / 1024).toFixed(1) + ' MB';
}

module.exports = { getMemoryUsage };
