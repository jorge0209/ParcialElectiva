Uso de nektos/act

¿Qué es act?

act es una herramienta que sirve para ejecutar los workflows de GitHub Actions directamente en el computador, sin necesidad de hacer un push al repositorio. En pocas palabras, permite simular lo que haría GitHub Actions, pero de forma local usando Docker.

Esto es útil porque permite:

Ver si el pipeline está bien configurado antes de subir cambios.

Detectar errores más rápido.

Revisar toda la ejecución del workflow desde la terminal.

Requisitos para usar act

Para que act funcione correctamente se necesita:

Docker instalado y funcionando

En Windows: Docker Desktop.

En Linux/Mac: Docker Engine.

La herramienta act instalada

Se puede descargar desde su repositorio oficial en GitHub.

Ejecutarlo desde la carpeta principal del proyecto, es decir, donde se encuentra .github/workflows, ya que allí es donde están definidos los workflows.

¿Cómo ejecutar el workflow localmente?

Una vez dentro de la carpeta del proyecto, se puede ejecutar el pipeline de forma local casi igual a como lo haría GitHub.

Para ejecutar únicamente el job principal (en este proyecto se llama build-test), se usa el siguiente comando:

act -j build-test


El parámetro -j build-test indica que solo se debe ejecutar ese job y no todo el workflow.

Si en cambio se quiere simular un evento completo, como si se hubiera hecho un push, se puede ejecutar:

act push


Cuando se usa cualquiera de estos comandos, act:

Carga el workflow definido en .github/workflows.

Inicia un contenedor Docker.

Ejecuta los pasos del pipeline (instalar dependencias, correr el linter, ejecutar pruebas y verificar cobertura).

Muestra todo el proceso directamente en la terminal.