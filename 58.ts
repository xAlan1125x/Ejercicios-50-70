let entrada: string = ";";

if (entrada.length !== 1) {
    console.log("Por favor, introduce solo un carácter.");  
} else {
    switch (entrada) {
        case ".":
        case "!":
        case "?":
        case ",":
        case ";":
        case ":":
            console.log("El carácter es un signo de puntuación.");
            break;
        case "0":
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
        case "6":
        case "7":
        case "8":
        case "9":
            console.log("El carácter es un dígito.");
            break;

        default:
            console.log("El carácter es otro tipo de símbolo."); break;
    }
}