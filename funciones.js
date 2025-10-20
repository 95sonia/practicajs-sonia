// 1. Verificar si un número es positivo, negativo o cero:

function verificarNumero(num) {
if (num > 0) {
    return "El número es positivo";
} else if (num < 0) {
    return"El número es negativo";
} else {
    return "El número es 0";
}
}
console.log (verificarNumero(-10));


// 2. Edad legal para votar:

function puedeVotar(edad) {
    if (edad >= 18) {
        return "Puede votar";
    } else {
        return "No puede votar";
    }
}
console.log(puedeVotar(15));


// 3. Mayor de dos números:

function mayorDeDos(num1, num2) {
    if (num1 > num2) {
        return num1;
    } else if (num1 < num2) {
        return num2;
    } else {
        return "Los números son iguales";
    }
}
console.log(mayorDeDos(10, 10));

// 4. Determinar si un número es divisible por 5

function esDivisiblePorCinco(numero) {
    if  (numero %5 === 0) {
        return "true";
    } else {
        return "false";
    }
}
console.log(esDivisiblePorCinco(13));   

// 5. Clasificar nota de examen

function clasificarNota(nota) {

    if (nota >= 90) {
        return "Excelente";
    } else if (nota >= 70 && nota < 90) {
        return "Buena";
    } else if (nota >= 50 && nota < 70) {
        return "Regular";
    } else {
        return "Insuficiente";
    }
}
console.log(clasificarNota(30));

