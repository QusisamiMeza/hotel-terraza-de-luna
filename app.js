// Motor lógico de cobro en recepción - Hotel Terraza De Luna

const nombreHotel = "Hotel Terraza De Luna";

// Tarifas publicadas por noche en USD
const precioSimple = 100;
const precioDoble = 120;
const precioTriple = 155;
const precioMatrimonial = 120;

// Datos simulados de la reserva en caja
let cliente = "Lucía Fernández";
let habitacionElegida = "Doble";
let cantidadNoches = 3;
let dineroIngresado = 400;

let precioPorNoche = 0;
let habitacionValida = true;

console.log(`=== ${nombreHotel} - Recepción ===`);
console.log(`Huésped: ${cliente}`);

// Tarifa según la habitación elegida
if (habitacionElegida === "Simple") {
    precioPorNoche = precioSimple;
} else if (habitacionElegida === "Doble") {
    precioPorNoche = precioDoble;
} else if (habitacionElegida === "Triple") {
    precioPorNoche = precioTriple;
} else if (habitacionElegida === "Matrimonial") {
    precioPorNoche = precioMatrimonial;
} else {
    habitacionValida = false;
    console.log(`[ERROR] La habitación "${habitacionElegida}" no existe. Opciones: Simple, Doble, Triple o Matrimonial.`);
}

// Cobro: solo se confirma si el dinero cubre el total
if (habitacionValida) {
    let costoTotal = precioPorNoche * cantidadNoches;

    console.log(`Habitación: ${habitacionElegida} - ${cantidadNoches} noche/s x USD ${precioPorNoche}`);
    console.log(`Total a pagar: USD ${costoTotal}`);
    console.log(`Dinero ingresado: USD ${dineroIngresado}`);

    if (dineroIngresado >= costoTotal) {
        let vuelto = dineroIngresado - costoTotal;
        console.log(`[CONFIRMADA] Reserva pagada. Vuelto: USD ${vuelto}`);
    } else {
        let faltante = costoTotal - dineroIngresado;
        console.log(`[ALERTA] Pago insuficiente. Faltan USD ${faltante} para confirmar la reserva.`);
    }
}
