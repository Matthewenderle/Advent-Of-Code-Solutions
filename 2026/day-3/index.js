import { fileToArray } from '../../utils/file.js';

const modes = {
  dev: true,
  real: true,
};

const correctDevPart1 = 2;
const correctDevPart2 = 4;

export default function (date) {
  const [year, day] = date.split('/');
  console.log(`Running solution for day ${day} of ${year}`);
  console.log(`Page:  https://adventofcode.com/${year}/day/${day}`);
  console.log(`Input: https://adventofcode.com/${year}/day/${day}/input\n`);

  const devFile = modes.dev ? fileToArray(`${year}/day-${day}/input-dev.txt`) : null;
  const inputFile = modes.real ? fileToArray(`${year}/day-${day}/input.txt`) : null;

  const devPart1 = modes.dev ? part1Solution(devFile) : 'na';
  const devPart2 = modes.dev ? part2Solution(devFile) : 'na';

  const part1 = modes.real ? part1Solution(inputFile) : 'na';
  const part2 = modes.real ? part2Solution(inputFile) : 'na';

  if (!modes.real) console.log(`⚠️   Skipping real solution\n`);

  console.log('Solutions: (Real :: Dev)');
  console.log(`  Part 1:  ${part1} :: ${devPart1} ${devPart1 === correctDevPart1 ? '✅' : `❌ (${correctDevPart1})`}`);
  console.log(`  Part 2:  ${part2} :: ${devPart2} ${devPart2 === correctDevPart2 ? '✅' : `❌ (${correctDevPart2})`}`);
}

const part1Solution = (inputFile) => {
  let solution = 0;

  const height = inputFile.length;
  const width = inputFile[0].length;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (inputFile[y][x] !== '#') continue;

      // console.log('Found tree at', x, y);

      const maxDistance = Math.min(width - x, height - y);

      for (let d = 1; d < maxDistance; d++) {
        const tL = inputFile[y][x];
        const tR = inputFile[y][x + d];
        const bL = inputFile[y + d][x];
        const bR = inputFile[y + d][x + d];

        solution += `${tL}${tR}${bL}${bR}` === '####' ? 1 : 0;
      }
    }
  }

  return solution;
};

const part2Solution = (inputFile) => {
  let solution = 0;

  const height = inputFile.length;
  const width = inputFile[0].length;

  const isValidTree = (x, y) => {
    if (x < 0 || x >= width || y < 0 || y >= height) return false;

    return inputFile[y][x] === '#';
  };

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!isValidTree(x, y)) continue;

      // console.log('Found tree at', x, y);
      for (let a = 1; a < width - x; a++) {
        for (let b = 0; b < height - y; b++) {
          if (!isValidTree(x + a, y + b)) continue;

          const A = isValidTree(x, y);
          const B = isValidTree(x + a, y + b);
          const C = isValidTree(x - b, y + a);
          const D = isValidTree(x + a - b, y + b + a);
          // console.log(`A:${A} B:${B} C:${C} D:${D}`);

          solution += A && B && C && D ? 1 : 0;
        }
      }
    }
  }

  return solution;
};
