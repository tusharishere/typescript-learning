"use strict";
function welcome() {
    console.log("Welcome to Angular");
}
welcome();
function sum(x, y) {
    return x + y;
}
let result = sum(2, 5);
console.log(result);
let result1 = function (x, y) {
    return x + y;
};
result1(10, 20);
console.log(result1);
