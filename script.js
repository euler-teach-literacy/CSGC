import os from 'node:os';

console.log('Platform:', os.platform());
console.log('Architecture:', os.arch());
console.log('OS Version:', os.version());
console.log('Total RAM (bytes):', os.totalmem());
console.log('Free RAM (bytes):', os.freemem());
console.log('CPUs:', os.cpus());
console.log('Uptime (sec):', os.uptime());
console.log('User:', os.userInfo());