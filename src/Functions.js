export function higherThan(num) {
  return value => value > num;
}

export function hasSubstring(substr) {
  return text => text.includes(substr);
}

export function multiply(num) {
  return factor => num * factor;
}
