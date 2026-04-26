let numero: number = 4567;
let cifras: number =0;

while (numero >= 1) {
    numero = Math.floor(numero / 10);
    cifras++;
}

console.log("El número tiene " + cifras + " cifras.");