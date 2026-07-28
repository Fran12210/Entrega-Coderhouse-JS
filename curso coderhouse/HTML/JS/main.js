console.log("CARGA CORRECTA DEL JS");
const nomProd = prompt("Ingrese el nombre del producto:");
let precioProd = prompt("Ingrese el valor del producto:");
let cantProd = prompt("Ingrese la cantidad de productos:");

precioProd = parseFloat(precioProd);
cantProd = parseInt(cantProd);

const totalProd = precioProd * cantProd;

alert("El producto ingresado es: " + nomProd + "\nEl precio del producto es: $" + precioProd + "\nLa cantidad de productos es: " + cantProd + "\nEl total a pagar es: $" + totalProd);

