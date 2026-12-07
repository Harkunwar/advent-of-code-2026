import fs from 'fs';
import path from 'path';

const input = fs.readFileSync(path.join(import.meta.dirname, 'input.txt'), 'utf-8');

const lines = input.split('\n');

function findMinRep(line) {
    let found = false;
    let minRep = 0;
    while (minRep <= line.length && !found) {
        let arr = [];
        minRep++;

        found = [...line].every((char, i) => {
            const j = i%minRep;
            if (char === '?') {
                return true;
            } else if (arr[j] && arr[j] !== char) {
                return false;
            } else {
                arr[j] = char;
                return true;
            }
        })
    }
    return minRep;
}

let minSum = 0;
for (const line of lines) {
    minSum += findMinRep(line);
}

console.log(minSum);

// Part 2
const fullBarCode = lines.join('');
const fullMinRep = findMinRep(fullBarCode);

console.log(fullMinRep);