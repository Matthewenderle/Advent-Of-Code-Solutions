import { fileToArray } from '../../utils/file.js';

const modes = { dev: true, real: true };

const correctDevPart1 = 357;
const correctDevPart2 = 3121910778619;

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

const hiToLoRange = [9, 8, 7, 6, 5, 4, 3, 2, 1, 0];

const part1Solution = (inputFile) => {
  let solution = 0;

  // find first index of the highest number in the range within each line
  // find the next highest number in the range within each line after the first one
  // get the sum of these highest numbers for each line
  // add the sum to the solution variable

  for (const line of inputFile) {
    const numbers = line.split('').map(Number);
    const numbersMinusLast = numbers.slice(0, -1);

    outer: for (const first of hiToLoRange) {
      const index = numbersMinusLast.indexOf(first);
      if (index !== -1) {
        for (const second of hiToLoRange) {
          const secondIndex = numbers.slice(index + 1).indexOf(second);
          if (secondIndex !== -1) {
            solution += parseInt(`${first}${second}`, 10);
            break outer;
          }
        }
      }
    }
  }
  return solution;
};

const part2Solution = (inputFile) => {
  let solution = 0;

  const ALLOWED_BATTS = 12;

  for (const line of inputFile) {
    const numbers = line.split('').map(Number);

    let selectedBatteries = [];
    let remainingNumbers = numbers;

    // once i find the highest number, add it to selectedBatteries and continue searching for the next highest number
    // slice numbers to the left of the found highest number for the next search
    // search for the next highest number in the remaining slice of numbers
    // repeat until the allowed number of batteries is selected or no more numbers are found

    while (selectedBatteries.length < ALLOWED_BATTS) {
      const stillNeed = ALLOWED_BATTS - selectedBatteries.length;
      const mustLeave = stillNeed - 1;
      const searchableLength = remainingNumbers.length - mustLeave;

      let found = false;

      for (const first of hiToLoRange) {
        const index = remainingNumbers.slice(0, searchableLength).indexOf(first);
        if (index !== -1) {
          selectedBatteries.push(first);
          remainingNumbers = remainingNumbers.slice(index + 1);
          found = true;
          break;
        }
      }
      if (!found) {
        break;
      }
    }

    solution += parseInt(selectedBatteries.join(''), 10);
  }

  return solution;
};
