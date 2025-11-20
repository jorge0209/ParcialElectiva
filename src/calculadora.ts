export class Calculadora {
  sumar(a: number, b: number): number {
    return a + b;
  }

  restar(a: number, b: number): number {
    return a - b;
  }

  multiplicar(a: number, b: number): number {
    return a * b;
  }

  dividir(a: number, b: number): number {
    if (b === 0) {
      throw new Error('El denominador no puede ser cero');
    }
    return a / b;
  }

  promedio(valores: number[]): number {
    if (!valores || valores.length === 0) {
      throw new Error('El arreglo no puede ser nulo ni vacío');
    }
    const suma = valores.reduce((acc, v) => acc + v, 0);
    return suma / valores.length;
  }
}
