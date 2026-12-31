export default {
  description: 'Show the list of available commands',
  async run({commands}) {
    console.log('Available commands:');
    for (const [ name, lazyLoad] of Object.entries(commands)) {
      const module = await lazyLoad();
      const description = module.default.description;

      console.log(`  ${name.padEnd(10)}${description}`);
    }
  },
};
