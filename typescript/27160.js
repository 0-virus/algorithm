"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fs = require("fs");
let counter = [0, 0, 0, 0];
let input = fs
    .readFileSync(process.platform === "linux" ? "dev/stdin" : "./input.txt")
    .toString()
    .split("\n");
let N = parseInt(input[0]);
for (let i = 1; i < N + 1; i++) {
    let [fruit, count] = input[i].split(" ");
    switch (fruit) {
        case "STRAWBERRY":
            counter[0] += parseInt(count);
            break;
        case "BANANA":
            counter[1] += parseInt(count);
            break;
        case "LIME":
            counter[2] += parseInt(count);
            break;
        case "PLUM":
            counter[3] += parseInt(count);
            break;
        default:
            break;
    }
}
let flag = 0;
for (const item of counter) {
    if (item === 5) {
        console.log("YES");
        break;
    }
    else
        flag++;
}
if (flag === 4)
    console.log("NO");
