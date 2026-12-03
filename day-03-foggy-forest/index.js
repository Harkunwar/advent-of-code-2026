import fs from 'fs';
import path from 'path';

const input = fs.readFileSync(path.join(import.meta.dirname, 'input.txt'), 'utf-8');

const grid = input.split('\n').map(line => line.split(''));

let squares = 0;
for (let x1 = 0; x1 < grid.length; x1++) {
    for (let y1 = 0; y1 < grid[x1].length; y1++) {
        if (grid[x1][y1] === '#') {
            let x2 = x1+1;
            let y2 = y1+1;
            while (x2 < grid.length && y2 < grid[x1].length) {
                if (`${grid[x1][y2]}${grid[x2][y1]}${grid[x2][y2]}` === `###`) {
                    squares++;
                }
                x2++;
                y2++;
            }

        }
    }
}

console.log(squares);


let rotatedSquares = 0;
for (let x1 = 0; x1 < grid.length; x1++) {
    for (let y1 = 0; y1 < grid[x1].length; y1++) {
        if (grid[x1][y1] === '#') {
            let dist = 1;
            while (dist < Math.max(grid.length - x1, grid[x1].length - y1)) {

                for (let steps = dist; steps > 0; steps--) {
                    let xtr = x1 + steps;
                    let ytr = y1 + dist - steps;
                    
                    let xbl = x1 - dist + steps;
                    let ybl = y1 + steps;

                    let xbr = x1 + (2 * steps) - dist;
                    let ybr = y1 + dist;

                    if (grid[xtr]?.[ytr] === '#' && grid[xbl]?.[ybl] === '#' && grid[xbr]?.[ybr] === '#') {
                        rotatedSquares++;
                    }
                }
                dist++; 
            }

        }
    }
}

console.log(rotatedSquares);