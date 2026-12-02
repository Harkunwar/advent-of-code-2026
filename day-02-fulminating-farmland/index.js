import fs from 'fs';
import path from 'path';

const input = fs.readFileSync(path.resolve(import.meta.dirname, 'input.txt'), 'utf-8').trim();
const infitePattern = 'roygbv';

function makeRoygbvIterator() {
    let index = 0;
    return {
        next() {
            const value = infitePattern[index];
            index = (index + 1) % infitePattern.length;
            return { value, done: false };
        },
        current() {
            return infitePattern[index];
        }
    };
}


const roygbvIterator = makeRoygbvIterator();
let steps = -1;
for (const puzzleLetter of input) {
    do {
        steps++
    }
    while (roygbvIterator.next().value !== puzzleLetter);
}

console.log(steps);

const occurances = new Map();
input.split('').forEach(letter => {
    occurances.set(letter, (occurances.get(letter) ?? 0) + 1);
});

let longestPossible = 1;
const longPattern = infitePattern.charAt(0) + [...infitePattern.substring(1)].toReversed().join('');

for (const letter of longPattern) {
    if (occurances.get(letter)) {
        longestPossible += 5 + ((occurances.get(letter) - 1) * 6);
        occurances.delete(letter);
    } else {
        longestPossible -= occurances.size ? 1 : 0;
    }
}
console.log(longestPossible);
