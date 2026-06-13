export function $(className) {
  return document.querySelector(`.${className}`);
}

export function $a(className) {
  return document.querySelectorAll(`.${className}`);
}