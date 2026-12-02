# Ejercicio: Cálculo de factorial en JavaScript

## Descripción

Crear un programa en JavaScript que solicite un número al usuario, calcule su factorial y muestre el resultado. El programa debe validar que el dato ingresado sea de tipo `number`.

## Requerimientos

1. Solicitar al usuario un número mediante `prompt()` o un campo `input` y almacenarlo en una variable.
2. Calcular el factorial del número recibido.
3. Imprimir el resultado por consola o en el DOM.
4. Validar que el dato de entrada sea de tipo `number`.
5. Si el dato ingresado no es un número válido, mostrar un mensaje de error y volver a solicitar el dato hasta que se ingrese un valor válido.

## Casos de prueba

### Caso 1

**Entrada:**

```text
5
```

**Salida esperada:**

```text
120
```

### Caso 2

**Entrada:**

```text
6
```

**Salida esperada:**

```text
720
```

## Criterios de evaluación

- El programa solicita correctamente el número al usuario.
- El cálculo del factorial es correcto.
- El resultado se muestra por consola o en el DOM.
- Se valida que la entrada sea numérica.
- Si la entrada no es válida, se muestra un mensaje de error y se vuelve a solicitar el dato.
- El programa funciona correctamente con los casos de prueba proporcionados.

## Consideraciones

- El factorial de un número entero positivo `n` se calcula multiplicando todos los números enteros desde `1` hasta `n`.
- El factorial de `0` es `1`.
- Para este ejercicio, se recomienda trabajar con números enteros no negativos.
