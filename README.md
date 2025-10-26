# Módulo 5 - Programación Avanzada en Javascript

María Teresa de la Fuente - 2025

## Actividad M5-ABP4 - Javascript Asíncrono

### Ruta de repositorio:

https://github.com/mt-dafonte/m5-abp4-asincronia


---


## Descripción

Ejercicio de **asincronía en JavaScript** utilizando **Callbacks, Promesas y Async/Await**.  
Permite al usuario ingresar sus datos (nombre, correo y ciudad) en un formulario, y al hacer clic en los botones correspondientes se muestra lo siguiente:

- Datos de ususario predefinidos en consola.  
- Datos ingresados por el usuario en consola y en pantalla.  
- Mensaje **"cargando"** mientras se procesa la información.

El proyecto también está optimizado para dispositivos móviles y tablets mediante **media queries**.

---

## Estructura de archivos
```
M5-ABP4_Asincronía/
│
├─ index.html
├─ assets/
│ ├─ css/
│ │ └─ style.css
│ └─ js/
│ └─ script.js
└─ img/
└─ vista-superior-escribiendo.jpg 
```

## Tecnologías utilizadas

- HTML5
- CSS3 (Flexbox y Grid)
- Media Queries para diseño responsive
- JavaScript ES6+
  - Callbacks
  - Promesas
  - Async/Await
- Bootstrap 5.3 para estilos base

---

## Funcionamiento

1. **Formulario de entrada:**
   - Campos: Nombre, Correo, Ciudad
   - Botones: Callback, Promise, Async/Await

2. **Validación de campos:**
   - Todos los botones usan la función `validarCampos()` para asegurar que se ingresen todos los datos antes de procesarlos.
   - Si algún campo está vacío, se muestra una alerta.

3. **Botones de asincronía:**
   - **Callback:**  
     Ejecuta la función `obtenerUsuarioCallback()`, mostrando los datos ingresados y predefinidos.
   - **Promise:**  
     Usa `obtenerUsuarioPromesa()` con `.then()` y `.catch()` para manejar la respuesta asincrónica.
   - **Async/Await:**  
     Funciona igual que la promesa pero usando `async`/`await` para simplificar la sintaxis.

4. **Salida de datos:**
   - Los datos del usuario predefinido se muestran en consola.
   - Los datos ingresados por el usuario se muestran en consola y en el DOM dentro del párrafo `#mensajeDatos`.
   - Mientras se procesa, se muestra el mensaje `Cargando datos...`.

---

## Uso

1. Clonar o descargar el repositorio.
2. Abrir `index.html` en el navegador.
3. Ingresar los datos en el formulario.
4. Hacer clic en cualquiera de los botones:
   - **Callback:** Muestra datos usando callbacks.
   - **Promise:** Muestra datos usando promesas.
   - **Async/Await:** Muestra datos usando async/await.
5. Observar la salida en consola y en pantalla.

---

## Responsive

- Tablets: ancho del formulario al 90%, inputs más compactos, botones ajustados.
- Celulares: inputs en columna, botones apilados verticalmente y de ancho completo.

---

