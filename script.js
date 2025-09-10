let num1 = prompt("Введите число:");
let result1;
if (num1 == 1) {
  result1 = "1 banana";
} else {
  result1 = num1 + " bananas";
}
alert(result1);
let answer= (num1 == 1) ? "1 banana" : num1 + " bananas";
alert(answer);

var num = +prompt("Введите число:");
var sum = 0;
for (var i = 2; i <= num; i = i + 2) {
    sum += i;
}
console.log("Сумма всех четных чисел до " + num + " равна " + sum);

var number = prompt("Введите число:");
var power = prompt("Введите степень:");
var result = 1;
for (var i = 1; i <= power; i++) {
    result = result * number;
}
alert("Ответ: " + result);