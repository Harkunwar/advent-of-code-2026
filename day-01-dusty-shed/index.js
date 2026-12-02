import fs from 'fs';
import path from 'path';

const input = fs.readFileSync(path.resolve(import.meta.dirname, 'input.txt'), 'utf-8');
const numbers = input.split('\n').map(Number);

const occurances = new Map();
numbers.forEach((number) => {
    occurances.set(number, 1 + (occurances.get(number) ?? 0));
});
const sortedOccurances = Array.from(occurances.keys()).toSorted((a,b) => occurances.get(b) - occurances.get(a));

const part1Answer = sortedOccurances.slice(0, 3).reduce((prev, curr) => prev * curr, 1);
console.log(part1Answer);

const part2Answer = sortedOccurances.toReversed().slice(0, 3).reduce((prev, curr) => prev * curr, 1);
console.log(part2Answer);
