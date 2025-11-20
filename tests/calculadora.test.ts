import { Calculadora } from '../src/calculadora';

describe('Calculadora', () => {
  const calc = new Calculadora();

  test('sumar', () => {
    expect(calc.sumar(2, 3)).toBe(5);
    expect(calc.sumar(-2, 2)).toBe(0);
  });

  test('restar', () => {
    expect(calc.restar(3, 2)).toBe(1);
    expect(calc.restar(-3, 2)).toBe(-5);
  });

  test('multiplicar', () => {
    expect(calc.multiplicar(2, 3)).toBe(6);
    expect(calc.multiplicar(0, 5)).toBe(0);
  });

  test('dividir', () => {
    expect(calc.dividir(4, 2)).toBe(2);
    expect(calc.dividir(5, 2)).toBe(2.5);
  });

  test('dividir por cero lanza error', () => {
    expect(() => calc.dividir(4, 0)).toThrow('El denominador no puede ser cero');
  });

  test('promedio', () => {
    expect(calc.promedio([2, 4, 6, 8])).toBe(5);
  });

  test('promedio arreglo vacío lanza error', () => {
    expect(() => calc.promedio([])).toThrow();
  });
});
