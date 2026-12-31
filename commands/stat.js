import { readStdin } from '../lib/index.js';

export default {
  description: 'Print the size of a file in bytes',
  async run({ maxSize }) {
    const totalSize = Buffer.byteLength(await readStdin(maxSize));
    console.log('File size:', totalSize, 'bytes');
  }
};
