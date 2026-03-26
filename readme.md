# Kiubo! – La versión actualizada de la app "Yo"

**Kiubo!** es una aplicación web moderna que te permite gestionar tus contactos y enviarles un saludo rápido por SMS con un solo clic. Es la evolución de la clásica app "Yo" que solo enviaba la palabra "Yo". Ahora, con **Kiubo!** puedes personalizar tus contactos y enviar un mensaje con la expresión "Kiubo!" (¿qué hubo?) directamente desde tu navegador.

## Características

- 📇 **Gestión de contactos**: Añade, edita y elimina contactos con nombre y número telefónico.
- 💾 **Almacenamiento local**: Los contactos se guardan en el `localStorage` del navegador, no se pierden al cerrar la pestaña.
- 📱 **Envío de SMS**: Al hacer clic en el botón de mensaje, se abre la aplicación de mensajería predeterminada del dispositivo con el número y el texto "Kiubo!" predefinido.
- 🎨 **Diseño moderno y responsivo**: Funciona perfectamente en móviles, tablets y escritorio.
- ⚡ **PWA lista**: Incluye manifest y service worker para instalar la app en tu dispositivo y usarla sin conexión (básico).

## Tecnologías utilizadas

- HTML5 semántico
- CSS3 (Flexbox, Grid, variables CSS)
- JavaScript (ES6+)
- LocalStorage API
- Service Worker (caché básico)
- Web App Manifest

## Cómo usar

1. **Agregar contactos**: Completa el formulario con nombre y número telefónico. Puedes incluir el código de país (ej. +521234567890).
2. **Enviar Kiubo!**: Junto a cada contacto, toca el ícono 📱. Se abrirá la app de mensajes con el número y el texto "Kiubo!". Solo debes pulsar enviar.
3. **Editar/Eliminar**: Usa los íconos ✏️ y 🗑️ para modificar o eliminar contactos.
4. **Borrar todos**: El botón "Borrar todos" elimina la lista completa.

## Requisitos para el envío de SMS

- El enlace `sms:` funciona en la mayoría de los dispositivos móviles (iOS, Android).
- En ordenadores de escritorio puede abrir una aplicación asociada o fallar. Para una experiencia óptima, usa la app en tu teléfono.
- El número telefónico debe estar en formato internacional para un mejor funcionamiento (ej. +521234567890).

## Instalación como PWA

1. Abre la aplicación en tu navegador (preferiblemente Chrome, Edge o Safari en iOS).
2. En Android/Chrome, toca el menú y selecciona "Instalar aplicación".
3. En iOS, comparte la página y elige "Agregar a la pantalla de inicio".

## Estructura de archivos
