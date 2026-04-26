const numeroSecreto: number = 7;
let intentos: umber = 0;
let acierto: boolean = false;

console.log("¡Adivina el número del 1 al 10! Tienes 3 intentos.");

while (intentos < 3 && !acierto) {
    let numeroIngresado: number = 5;

    console.log("Intento " + (intentos + 1) + ": " + numeroIngresado);

    if (numeroIngresado === numeroSecreto) {
        acierto = true;
        console.log("¡Felicidades! Has adivinado el número.");
    } else {
        console.log("Número incorrecto. Inténtalo de nuevo.");
    }intentos++;
}

if (!acierto) {
    console.log("Lo siento, has agotado tus intentos. El número secreto era " + numeroSecreto + ".");
}