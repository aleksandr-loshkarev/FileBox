import { readStdin, detectType } from '../lib/index.js';

export default {
  description: 'Detect the type of a file based on its content',
  async run({ maxSize }) {
    const file = await readStdin(maxSize);
    const found = detectType(file);
    console.log('Type:', found ? `${found.type} (${found.mime})` : 'unknown');
  },
};
