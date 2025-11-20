¿Cómo identificar fallos de linter, pruebas y cobertura en los logs?

Cuando uno revisa los logs del pipeline (ya sea en GitHub Actions o en act), se puede identificar el tipo de error por la etapa donde se detiene y el mensaje que aparece:

1. Fallos del linter (ESLint)
Cuando el error es del linter, normalmente aparecen mensajes como:

“error”

“Unexpected…”

“Missing…”

“no-unused-vars”

Y GitHub Actions muestra que el error ocurrió exactamente en el paso Linter.
Además, la ejecución se detiene antes de llegar a las pruebas.

2. Fallos en pruebas (Jest)
Los fallos de pruebas son muy fáciles de identificar porque Jest indica exactamente cuál test falló.
Los mensajes más comunes son:

“Expected: … Received: …”

“toBe…”

“Test suite failed…”

Cuando pasa esto, el pipeline llega al paso de Tests, pero no continúa.

3. Fallos de cobertura
Aquí las pruebas pueden salir todas correctas, pero si la cobertura no llega al mínimo definido (en este caso 80%), Jest muestra algo como:

“Coverage for lines (65%) does not meet global threshold (80%)”

Cuando esto pasa, el pipeline marca error aunque los tests hayan pasado.

Run fallido (ejemplo generado por mí)

Este es un ejemplo de cómo se ve un run fallido cuando hay un error en una función o prueba:

FAIL  tests/calculadora.test.ts
  Calculadora
    ✕ sumar (12 ms)

  ● Calculadora › sumar
    expect(received).toBe(expected)

    Expected: 5
    Received: 7

Test Suites: 1 failed, 0 passed
Tests:       1 failed, 6 passed


Qué se ve aquí:

Un test específico falló (“sumar”).

La expectativa no coincidió.

El pipeline se detiene y marca X failed.

Run exitoso (ejemplo real)
PASS  tests/calculadora.test.ts
  Calculadora
    ✓ sumar
    ✓ restar
    ✓ multiplicar
    ✓ dividir
    ✓ dividir por cero lanza error
    ✓ promedio
    ✓ promedio arreglo vacío lanza error

----------------|---------|----------|---------|---------|
All files       |     100 |      100 |     100 |     100 |


Qué se ve aquí:

Todas las pruebas pasaron.

La cobertura cumple (en este caso 100%).

El pipeline continúa sin ningún problema.

 Diferencia entre run fallido y exitoso (explicación simple)

El run fallido siempre termina antes de completar el workflow y muestra claramente cuál fue la causa (linter, test o cobertura).

El run exitoso pasa todas las etapas y finaliza sin errores, mostrando todos los pasos en verde.

 Parte 5 – IA y Ética (versión NO IA)
Dos métodos para detectar código generado por IA

Revisión del estilo de programación (stylometry)
Un profesor o revisor puede comparar el estilo del código con trabajos anteriores del estudiante:

nombres de variables

forma de escribir funciones

comentarios

organización del archivo

Si hay un cambio brusco y repentino, es una señal de que el código pudo ser generado con asistencia.

Detectores automáticos o patrones estadísticos
Existen herramientas que analizan si el texto o código sigue patrones normalmente usados por modelos de IA.
Estos detectores no son perfectos, pero sirven para identificar probabilidades o señales.

Por qué NO se puede asegurar al 100% la autoría

No es posible afirmar con total seguridad que algo lo escribió una persona o una IA porque:

Los detectores pueden equivocarse (falsos positivos).

Cualquier estudiante puede modificar el código generado por IA para hacerlo parecer propio.

Dos personas pueden tener estilos de programación muy parecidos.

Los modelos de IA pueden generar código muy similar al humano.

Por eso, solo se pueden dar probabilidades, no certezas.

Políticas razonables sobre el uso de IA en educación y calidad del software

Permitir el uso de IA como apoyo, pero no para entregar trabajo completo sin entenderlo.

Exigir que el estudiante declare cuándo usó IA y para qué.

Complementar entregas con explicaciones orales, donde el estudiante demuestre que entiende lo que entregó.

Fomentar el uso responsable: la IA debe ayudar a aprender, no reemplazar al estudiante.

Recordar que el autor responsable del código sigue siendo quien lo entrega, aunque haya usado herramientas de asistencia.