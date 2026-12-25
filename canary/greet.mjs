export function greet(name) {
  name = String(name);
  return `Hello, ${name}!`;
}

console.log(greet(process.argv[2]));
