import { fileToArray } from '../../utils/file.js';

const modes = {
  dev: true,
  real: true,
};

const correctDevPart1 = 31;
const correctDevPart2 = 16;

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

  for (const barcode of inputFile) {
    for (let d = 1; d <= barcode.length; d++) {
      if (!isValidPattern(barcode, d)) continue;

      solution += d
      break;
    }
  }


  return solution;
};

const part2Solution = (inputFile) => {
  // inputFile = ['rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r']

  const singleLine = [inputFile.join('')]
  return part1Solution(singleLine);
};


const isValidPattern = (barcode, patternLength) => {
  const pattern = new Map();

  for (let i = 0; i < barcode.length; i++) {
    const color = barcode[i];

    if (color === '?') continue;

    const index = i % patternLength;

    if (pattern.has(index) && pattern.get(index) !== color) {
      return false;
    }

    pattern.set(index, color);
  }

  return true;
};