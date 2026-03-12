import seedrandom from 'seedrandom'

let prng = seedrandom();

let seedPRNG: (seed: string) => void;
seedPRNG = seed => {prng = seedrandom(seed)};

let randomNumber: (min: number, max: number) => number;
randomNumber = (min, max) => (
  min + (max - min) * prng.quick()
);

let randomInt: (min: number, max: number) => number;
randomInt = (min, max) => {
  let end = max + 1;
  let r = randomNumber(min, end) >>> 0;
  return Math.min(r, max);
}

export {
  seedPRNG,
  randomNumber,
  randomInt,
}