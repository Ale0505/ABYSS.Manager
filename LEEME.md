# ABYSS Manager · V2.4 — reparación de acceso

Actualización del frontend estático para GitHub Pages basada en app.js original de ABYSS-Produccion-V2.1, con el diseño nuevo aportado (HTML, CSS, UI e iconos).

## Instalación desde iPhone

1. Guarda y descomprime el ZIP en Archivos.
2. En GitHub, abre el repositorio de ABYSS Manager (no el de la tienda pública).
3. En la rama y carpeta configuradas para GitHub Pages, sube TODOS los archivos extraídos juntos, sobrescribiendo los archivos de igual nombre. El archivo principal debe llamarse index.html. No subas el ZIP ni la carpeta contenedora.
4. Confirma los cambios (Commit changes) y espera a que se publique GitHub Pages.
5. Abre la URL habitual en Safari, recarga y comprueba que la cabecera muestra MANAGER · V2.4 tras el acceso.

Si la app instalada en la pantalla de inicio conserva una versión anterior, prueba primero la URL directamente en Safari. Si es necesario, vuelve a añadir el acceso directo. No elimines registros ni ejecutes SQL.

## Qué se conserva y qué se corrige

- URL original y clave publicable original de Supabase; no se incluye contraseña ni clave de servicio.
- Acceso privado, tabla manager_state, identidad por owner y comportamiento de lectura/guardado de V2.1. No hay migraciones ni SQL en este paquete. No se ha conectado al proyecto real, modificado su esquema ni sus filas.
- Los 12 módulos y la lógica comercial de V2.1 permanecen sin cambios. No se añaden requisitos de fases que no estuvieran programados.
- Diseño nuevo con sus animaciones, iconos y navegación. Modo oscuro reparado y preferencia local por dispositivo.
- Corrección de expresiones regulares de la capa visual y compatibilidad CSS de avisos y gestos.
- Archivo quote-pdf.js con su nombre correcto; versión de recursos actualizada para evitar caché obsoleta. Service worker sin caché de datos o autenticación.
- Mensaje de error de red más claro. Si persiste, revisar conectividad, estado del proyecto Supabase y despliegue (no borrar la base ni desactivar sus protecciones).

## Comprobaciones y límites

Validación de sintaxis JavaScript, referencias HTML/manifest y coincidencia exacta de URL/clave con V2.1 original. Prueba simulada de fallo de red, reintento de sesión, lectura por owner sin escrituras, generación de vistas de los doce módulos, variantes, panel de producción y modo oscuro. La dependencia PDF y el acceso a Supabase real no se han probado en vivo; tampoco se ha podido ejecutar un navegador completo en este entorno. Se requiere comprobación final en Safari tras publicar.

Los datos y credenciales privadas permanecen en Supabase. Si aparece una cuenta vacía inesperadamente, no crees ni restaures registros: comprueba primero que accediste con el usuario correcto.
