import { fileToString } from '../../utils/file.js';

const modes = {
  dev: true,
  real: true,
};

const correctDevPart1 = 30;
const correctDevPart2 = 31;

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

const haystack = 'roygbv'.split('');
const hayLength = haystack.length;

const part1Solution = (inputFile) => {
  let solution = 0;

  const steps = inputFile.split('');

  let currentStackIndex = 0;

  steps.forEach((x) => {
    const hayIndex = haystack.indexOf(x);
    const delta = hayIndex - currentStackIndex === 0 ? 6 : hayIndex - currentStackIndex;

    // console.log(`Idx: [o]=${currentStackIndex}(${haystack[currentStackIndex]}) [n]=${hayIndex}(${haystack[hayIndex]})`);
    // console.log('Delta=', delta);

    if (delta < 0) solution += delta + 6;
    else if (delta <= 6) solution += delta;

    currentStackIndex = hayIndex;
  });

  return solution;
};

const part2Solution = (inputFile) => {
  let solution = 0;

  // inputFile = 'vrvbvg';
  const steps = inputFile.split('');

  const PRIORITY = [0, 5, 4, 3, 2, 1];
  const priorityLetter = PRIORITY.map((x) => haystack[x]);

  const stepCounts = steps.reduce((acc, e) => acc.set(e, (acc.get(e) || 0) + 1), new Map());

  let orderedSteps = '';

  priorityLetter.forEach((p) => {
    const letterString = p.repeat(stepCounts.get(p));
    orderedSteps = `${orderedSteps}${letterString}`;
  });

  solution = part1Solution(orderedSteps);

  return solution;
};
