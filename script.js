import chalk from 'chalk';
import { argv } from 'process';

const error = chalk.bold.red;
const warning = chalk.hex('#26ff00ff'); // Orange color

console.log(error('Error!'));
console.log(warning('Warning!'));

console.log('Start');
setTimeout(()=>
{
    console.log('Timeout');
},0);
console.log('End');

let Id1=setTimeout(() => console.log("This runs after 2 seconds"),2000);
let Id2=setInterval(() => {console.log("This runs after every second");clearInterval(Id2)},1000);

console.log(global)
console.log(process)
console.log(argv)