var num = +prompt("Введите число")
if (num == 1) {
    alert("1 banana")
} else if (num > 1) {
    alert(num + " bananas")
}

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