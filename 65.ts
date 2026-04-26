let n1: number = 10;
let n2: number = 5;
let continuar: boolean = true;

while (continuar) {
    if (n1 % n2 ===0) {
        console.log(`${n1} es múltiplo de ${n2}`);  
    } else {
        console.log(`${n1} no es múltiplo de ${n2}`);
        continuar = false;      
    }
    }