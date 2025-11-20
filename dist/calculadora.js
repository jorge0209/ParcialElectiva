"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Calculadora = void 0;
class Calculadora {
    sumar(a, b) {
        return a + b;
    }
    restar(a, b) {
        return a - b;
    }
    multiplicar(a, b) {
        return a * b;
    }
    dividir(a, b) {
        if (b === 0) {
            throw new Error('El denominador no puede ser cero');
        }
        return a / b;
    }
    promedio(valores) {
        if (!valores || valores.length === 0) {
            throw new Error('El arreglo no puede ser nulo ni vacío');
        }
        const suma = valores.reduce((acc, v) => acc + v, 0);
        return suma / valores.length;
    }
}
exports.Calculadora = Calculadora;
