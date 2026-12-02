import { shiftMinutes } from './shift.mjs';

const args = process.argv.slice(2);

if (args.length !== 2 || args.some((hour) => !/^(?:[01]?[0-9]|2[0-3])$/.test(hour))) {
  console.error('Usage: node cli.mjs START END (whole hours from 0 to 23)');
  process.exitCode = 1;
} else {
  const [start, end] = args.map(Number);
  console.log(`${shiftMinutes(start, end)} minutes`);
}
