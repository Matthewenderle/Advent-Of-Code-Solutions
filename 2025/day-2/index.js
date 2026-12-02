import { fileToString } from '../../utils/file.js';
import { range } from '../../utils/math.js';

const modes = { dev: true, real: true };

const correctDevPart1 = 1227775554;
const correctDevPart2 = 4174379265;

export default function (date) {
  const [year, day] = date.split('/');
  console.log(`Running solution for day ${day} of ${year}`);
  console.log(`Page:  https://adventofcode.com/${year}/day/${day}`);
  console.log(`Input: https://adventofcode.com/${year}/day/${day}/input\n`);

  const devFile = modes.dev ? fileToString(`${year}/day-${day}/input-dev.txt`) : null;
  const inputFile = modes.real ? fileToString(`${year}/day-${day}/input.txt`) : null;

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
  let invalidIDs = [];

  for (const line of inputFile.split(',')) {
    const [a, b] = line.split('-');

    const rangeArray = range(parseInt(a), parseInt(b));

    for (const num of rangeArray) {
      const len = num.toString().length;
      const midPoint = Math.floor(len / 2);
      const firstHalf = num.toString().slice(0, midPoint);
      const secondHalf = num.toString().slice(midPoint);
      const likeFirstHalf = firstHalf === secondHalf;

      if (likeFirstHalf) {
        invalidIDs.push(num);
      }
    }
  }

  solution = invalidIDs.reduce((acc, curr) => acc + curr, 0);
  return solution;
};

const part2Solution = (inputFile) => {
  let solution = 0;
  let invalidIDs = [];

  for (const line of inputFile.split(',')) {
    const [a, b] = line.split('-');

    const rangeArray = range(parseInt(a), parseInt(b));

    for (const num of rangeArray) {
      const strNum = num.toString();

      for (const patternLength of range(1, Math.floor(strNum.length / 2))) {
        if (strNum.length % patternLength === 0) {
          const repeatedPattern = strNum.slice(0, patternLength);
          if (strNum === repeatedPattern.repeat(strNum.length / patternLength)) {
            if (!invalidIDs.includes(num)) invalidIDs.push(num);
          }
        }
      }
    }
  }

  solution = invalidIDs.reduce((acc, curr) => acc + curr, 0);
  return solution;
};
