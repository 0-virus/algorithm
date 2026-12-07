"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fs = require("fs");
const recursion = (str, l, r, level) => {
    if (l >= r)
        return [1, level];
    if (str[l] === str[r])
        return recursion(str, l + 1, r - 1, level + 1);
    return [0, level];
};
let input = fs
    .readFileSync(process.platform === "linux" ? "dev/stdin" : "./input.txt")
    .toString()
    .split("\n");
let T = parseInt(input[0]);
for (let i = 1; i < T + 1; i++) {
    let str = input[i].trim();
    console.log(recursion(str, 0, str.length - 1, 1).join(" "));
}
