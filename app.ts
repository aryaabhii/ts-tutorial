// first code
function greet(msg: string): string {
  return `Hello, ${msg}!`;
}

const message: string = greet("World");

var htmlClass = document.getElementsByClassName('head')[0] as HTMLElement;
if (htmlClass) {
  htmlClass.append(message);
}