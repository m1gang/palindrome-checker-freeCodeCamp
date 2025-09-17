# Palindrome Checker - Proyecto FreeCodeCamp

## Descripción del Proyecto
Este es un proyecto de **Comprobador de Palíndromos** desarrollado como parte del currículo de **FreeCodeCamp - JavaScript Algorithms and Data Structures Certification**.  
La aplicación permite verificar si una palabra o frase es un **palíndromo** (se lee igual de izquierda a derecha y de derecha a izquierda, ignorando mayúsculas, espacios y símbolos).

---

## Funcionalidades
- **Normalización de Entrada**: Convierte el texto a minúsculas y elimina espacios, símbolos y signos de puntuación.  
- **Verificación de Palíndromos**: Compara la cadena normalizada con su versión invertida.  
- **Validación de Entrada**: Muestra una alerta si el campo está vacío.  
- **Interfaz Visual**: Indica con un mensaje y color si el texto ingresado es o no un palíndromo.

---

## Tecnologías Utilizadas
- **HTML5**: Estructura de la aplicación.  
- **CSS3**: Estilos y diseño visual.  
- **JavaScript (ES6+)**: Lógica de validación y manipulación del DOM.  

---

## Estructura del Proyecto
Palindrome-Checker/
├── index.html # Página principal
├── script.js # Lógica de la aplicación
├── styles.css # Estilos CSS
└── README.md # Documentación del proyecto

yaml
Copiar código

---

## Cómo Usar
1. Abre el archivo `index.html` en tu navegador web.  
2. Ingresa una palabra o frase en el campo de texto.  
3. Haz clic en el botón de verificación.  
4. La aplicación mostrará si el texto ingresado es un **palíndromo** o no.  

Ejemplos:  
- `"RaceCar"` → ✅ Es un palíndromo  
- `"FreeCodeCamp"` → ❌ No es un palíndromo  

---

## Algoritmo de Verificación
1. Convierte la entrada a minúsculas.  
2. Elimina todos los caracteres que no sean letras ni números (`a-z0-9`).  
3. Invierte la cadena y la compara con la original normalizada.  
4. Devuelve `true` si son iguales, `false` si no.  

---

## Características Técnicas
- **Expresiones Regulares**: Para limpiar la entrada y quedarse solo con letras y números.  
- **Manipulación del DOM**: Muestra mensajes dinámicos en la interfaz.  
- **Validación Básica**: Maneja el caso de campos vacíos con una alerta.  
- **Interfaz Clara**: Usa colores para diferenciar el resultado (verde = palíndromo, rojo = no palíndromo).  

---

## Requisitos de FreeCodeCamp
Este proyecto cumple con los requisitos del desafío **Palindrome Checker** de FreeCodeCamp:  

✅ Acepta strings de entrada.  
✅ Elimina espacios y símbolos antes de la verificación.  
✅ Diferencia entre palíndromos y no-palíndromos.  
✅ Devuelve el resultado en pantalla al usuario.  

---

## Autor
Desarrollado como parte del currículo de **FreeCodeCamp - JavaScript Algorithms and Data Structures Certification**.  
Autor: [MiGanG](https://github.com/m1gang)  