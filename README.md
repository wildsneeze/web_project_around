# Around The U.S.

### Página web interactiva y adaptable donde los usuarios pueden compartir fotos de lugares que han visitado y editar su perfil. Todos los datos se guardan en un servidor a través de una API REST.

**[Proyecto en GitHub Pages](https://wildsneeze.github.io/web_project_around/)**

## Funciones

## Perfil y tarjetas

- El perfil (nombre, descripción y foto) y las tarjetas se cargan desde el servidor al abrir la página.
- Editar el nombre y la descripción del perfil.
- Cambiar la foto de perfil: al pasar el cursor sobre ella aparece un ícono de editar, y al hacer clic se abre un formulario para el enlace de la nueva imagen.
- Agregar nuevas tarjetas con un título y la URL de una imagen.
- Dar y quitar "Me gusta" a las tarjetas. El estado se guarda en el servidor.
- Eliminar tarjetas propias. El ícono de papelera solo aparece en las tarjetas creadas por el usuario, y antes de eliminar se pide confirmación.
- Ver una versión ampliada de cada imagen al hacer clic en ella.
- Mientras se guardan los cambios, el botón del formulario muestra **"Guardando..."**.

## Validación de formularios

- Cada campo se valida en tiempo real mientras el usuario escribe.
- Los mensajes de error aparecen debajo de cada campo inválido, y el campo se marca en rojo.
- El botón **Guardar** permanece inactivo hasta que todos los campos son válidos.
- Al volver a abrir un formulario, los errores anteriores se borran y el botón recupera el estado que le corresponde.

| Formulario             | Campo            | Reglas                               |
| ---------------------- | ---------------- | ------------------------------------ |
| Editar perfil          | Nombre           | Obligatorio, de 2 a 40 caracteres    |
| Editar perfil          | Acerca de mí     | Obligatorio, de 2 a 200 caracteres   |
| Nuevo lugar            | Título           | Obligatorio, de 2 a 30 caracteres    |
| Nuevo lugar            | URL de la imagen | Obligatorio, debe ser una URL válida |
| Cambiar foto de perfil | URL de la imagen | Obligatorio, debe ser una URL válida |

## Ventanas emergentes

Cada ventana emergente se puede cerrar de tres formas:

- con el botón de cerrar (✕),
- haciendo clic en la superposición, fuera de la ventana,
- pulsando la tecla `Esc`.

---

## Arquitectura (POO)

El código está organizado en clases. Cada una tiene una sola responsabilidad y vive en su propio archivo dentro de `src/components/`. Ninguna clase crea instancias de otras: se comunican mediante callbacks que `index.ts` les pasa al crearlas.

| Clase                   | Responsabilidad                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------- |
| `Api`                   | Agrupa todas las solicitudes al servidor. Comprueba cada respuesta y lanza un error si falla. |
| `FormValidator`         | Valida los campos de un formulario y activa o desactiva su botón de envío.            |
| `Card`                  | Crea el elemento de una tarjeta a partir de un `<template>` y gestiona sus botones.   |
| `Section`               | Renderiza una lista de elementos en un contenedor de la página.                       |
| `Popup`                 | Abre y cierra una ventana emergente (botón ✕, superposición y tecla `Esc`).           |
| `PopupWithImage`        | Hereda de `Popup` y muestra la imagen ampliada con su título.                         |
| `PopupWithForm`         | Hereda de `Popup`, recoge los valores del formulario y los envía a un callback. Muestra el estado de carga del botón. |
| `PopupWithConfirmation` | Hereda de `Popup` y ejecuta la acción asignada solo cuando el usuario confirma.       |
| `UserInfo`              | Lee y actualiza el nombre, la descripción y la foto del perfil en la página.          |

`index.ts` solo crea las instancias y conecta los eventos. El usuario y las tarjetas se piden en paralelo con `Promise.all`, y las tarjetas se renderizan después de recibir el `_id` del usuario.

## API

Servidor: `https://around-api.es.tripleten-services.com/v1`. Todas las solicitudes llevan el token del usuario en el encabezado `authorization`.

| Acción                 | Método   | Ruta                    |
| ---------------------- | -------- | ----------------------- |
| Obtener el usuario     | `GET`    | `/users/me`             |
| Obtener las tarjetas   | `GET`    | `/cards/`               |
| Editar el perfil       | `PATCH`  | `/users/me`             |
| Cambiar la foto        | `PATCH`  | `/users/me/avatar`      |
| Agregar una tarjeta    | `POST`   | `/cards/`               |
| Eliminar una tarjeta   | `DELETE` | `/cards/:cardId`        |
| Dar "Me gusta"         | `PUT`    | `/cards/:cardId/likes`  |
| Quitar "Me gusta"      | `DELETE` | `/cards/:cardId/likes`  |

## Estructura

```
public/          Archivos que se publican: HTML, CSS, imágenes y el JS compilado
src/
  components/    Clases (una por archivo)
  utils/         Constantes y tipos de datos compartidos
  index.ts       Punto de entrada: crea las instancias y conecta los eventos
tsconfig.json    Configuración del compilador (src → public)
```

## Cómo ejecutarlo

1. Compilar el código TypeScript:
   ```
   tsc
   ```
   Durante el desarrollo, `tsc --watch` recompila automáticamente al guardar.
2. Abrir `public/index.html` con un servidor local (por ejemplo, la extensión Live Server de VS Code).

---

## Tecnologías usadas

- **HTML**: elementos `<template>` y validación nativa con los atributos `required`, `minlength`, `maxlength` y `type="url"`.
- **CSS**: Flexbox, Grid, pseudoelementos (`::after`), transiciones, media queries y metodología **BEM**.
- **TypeScript**:
  - Programación orientada a objetos: clases, `private` / `protected` / `public`, herencia con `extends` y `super`.
  - Interfaces separadas para los datos enviados y recibidos, alias de tipo, genéricos (`Section<T>`) y tipado de eventos (`KeyboardEvent`, `MouseEvent`, `SubmitEvent`).
  - Bajo acoplamiento mediante callbacks.
  - Módulos ES (`import` / `export`).
- **Asincronía y API**:
  - `fetch` con los métodos `GET`, `POST`, `PATCH`, `PUT` y `DELETE`.
  - `async` / `await`, `Promise.all` y manejo de errores con `try` / `catch` / `finally`.
  - Comprobación de `res.ok` en cada respuesta.
- **JavaScript (DOM)**:
  - API de validación de restricciones (`ValidityState`, `validationMessage`).
  - Gestión de eventos (`input`, `submit`, `click`, `mousedown`, `keydown`).
- **GitHub Actions**: despliegue automático de la carpeta `public/` en GitHub Pages.
