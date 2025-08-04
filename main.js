let a = prompt("ismingizni kiriting");
let b = prompt("bironta harf kiriting");


if (a && a.includes(b)) {
   console.log(b)
   alert(a + " ismida '" + b + "' harf mavjud");
} else {
   console.log(b)
   alert(a + " ismida '" + b + "' harf mavjud emas");
}
