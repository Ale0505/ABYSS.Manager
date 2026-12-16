# Despliegue ABYSS Manager V2.2
1. Supabase: crea un proyecto, ejecuta `supabase.sql` en SQL Editor.
2. Authentication > Providers > Email: desactiva "Allow new users to sign up". Crea tu usuario en Authentication > Users (correo + contraseña, marca Auto Confirm).
3. Edita `config.js` con tu Project URL y la clave pública (anon/publishable). Nunca service_role.
4. Sube todos los archivos a un repositorio de GitHub y activa Pages (Settings > Pages > rama main, carpeta /).
5. En iPhone/iPad: Safari > Compartir > Añadir a pantalla de inicio.
Si dos dispositivos editan a la vez, el segundo en guardar recibe aviso de conflicto: recarga para no pisar datos.
