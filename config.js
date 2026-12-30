'use strict';

const DEFAULT_MAX_SIZE = 1048576;

function loadConfig(commands) {
  const maxSize = Number(process.env.FILEBOX_MAX_SIZE ?? DEFAULT_MAX_SIZE);

  if (!Number.isInteger(maxSize) || maxSize <= 0) {
    throw new Error(`FILEBOX_MAX_SIZE must be a positive integer, got "${process.env.FILEBOX_MAX_SIZE}"`);
  }

  return {
    maxSize,
    debug: process.env.FILEBOX_DEBUG === 'true',
    commands,
  };
}

module.exports = { loadConfig };
