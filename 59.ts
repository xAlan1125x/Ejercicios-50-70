let char: string = 'a';

switch(char.toLowerCase()) {
    case 'a': case 'e': case 'i':case 'o': case 'u':
        console.log("La letra es una vocal"); break;
    case '0': case '1': case '2': case '3': case '4':
    case '5': case '6': case '7': case '8': case '9':
        console.log("La letra es un número"); break;
    default: console.log("La letra es una consonante"); break;
}