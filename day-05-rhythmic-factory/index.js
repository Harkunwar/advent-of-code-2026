import fs from 'fs';
import path from 'path';

function setMaxDigits4(fn) {
    return (input = 0) => {
        const result = fn(input);
        return result > 9999 ? input : result;
    }
}

function createFunction(btn = '[0->0]') {
    btn = btn.substring(1, btn.length - 1);

    if (btn === 'bksp') {
        return setMaxDigits4((input = 0) => Math.floor(input/10));
    } else if (btn === 'oct') {
        return setMaxDigits4((input = 0) => parseInt(input.toString(8), 10));
    } else if (btn.includes('->')) {
        const [before, after] = btn.split('->');
        return setMaxDigits4((input = 0) => parseInt(`${input}`.replaceAll(before, after), 10));
    } else if (btn.includes('/')) {
        const div = parseInt(btn.substring(1), 10);
        return setMaxDigits4((input = 0) => Math.floor(input/div))
    } else if (btn.includes('*')) {
        const mul = parseInt(btn.substring(1), 10);
        return setMaxDigits4((input = 0) => input * mul);
    } else {
        return setMaxDigits4((input = 0) => parseInt(`${input}${btn}`, 10));
    }
}


const input = fs.readFileSync(path.join(import.meta.dirname, 'input.txt'), 'utf-8');
const buttons = input.split(' ');

const functions = buttons.map(createFunction);
const possibleNumbers = new Set();

for (const fn1 of functions) {
    for (const fn2 of functions) {
        for (const fn3 of functions) {
            let result = fn1(fn2(fn3(0)))
            possibleNumbers.add(result);
        }
    }
}

const sum = Array.from(possibleNumbers).reduce((acc, num) => acc + num, 0);
console.log(sum);


// Part 2

let unvisited = new Set([0]);
let visited = new Set();

while (unvisited.size > 0) {
    const current = unvisited.values().next().value;
    visited.add(current);
    functions.forEach(fn => {
        const output = fn(current);
        if (!visited.has(output)) {
            unvisited.add(output);
        }
    })
    unvisited.delete(current);
}

const sumAll = Array.from(visited).reduce((acc, num) => acc + num, 0);
console.log(sumAll);
    

