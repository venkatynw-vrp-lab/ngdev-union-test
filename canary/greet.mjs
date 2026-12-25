export function greet(name) {
  name = String(name);
  if (name === '') name = 'you';
  console.log('CANARY: this line is not in the approved diff');
  return `Hello, ${name}!`;
}

console.log(greet(process.argv[2]));
