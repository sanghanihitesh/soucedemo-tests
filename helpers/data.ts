export const PASSWORD = 'secret_sauce';

export const users = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  problem: 'problem_user',
  glitchy: 'performance_glitch_user',
};

// quick and dirty random data for the checkout form, no need to pull in a
// whole library for a couple of fields
export function randomName() {
  const names = ['Alex', 'Sam', 'Jordan', 'Taylor', 'Casey', 'Morgan'];
  return names[Math.floor(Math.random() * names.length)];
}

export function randomZip() {
  return String(Math.floor(10000 + Math.random() * 89999));
}
