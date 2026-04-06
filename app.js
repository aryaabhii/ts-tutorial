"use strict";
// first code
function greet(msg) {
    return `Hello, ${msg}!`;
}
const message = greet("World");
var htmlClass = document.getElementsByClassName('head')[0];
if (htmlClass) {
    htmlClass.append(message);
}
