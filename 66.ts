let x: number = 5;
let y: number = 20;

if (x % y === 0) {
    console.log(`${x} es múltiplo de ${y}`);
} else if  (y % x === 0) {
    console.log(`${y} es múltiplo de ${x}`);
} else {
    console.log(`${x} y ${y} no son múltiplos entre sí`);
}