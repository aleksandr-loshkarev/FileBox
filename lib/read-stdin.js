'use strict';

async function readStdin(maxSize) {
  const chunks = [];
  let size = 0;

  for await (const chunk of process.stdin) {
    size += chunk.length;
    if (size > maxSize) {
      throw new Error(`File size exceeds the maximum allowed size of ${maxSize} bytes.`);
    }
    chunks.push(chunk);
  }

  return Buffer.concat(chunks);
}

module.exports = { readStdin };
