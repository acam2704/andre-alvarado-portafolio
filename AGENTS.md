# Reglas del proyecto

## Verificación obligatoria al final de cada cambio (SIEMPRE)

Al terminar cualquier cambio, la página debe quedar funcionando en el servidor de desarrollo:

- `http://localhost:3000`
- `http://192.168.0.37:3000` (IP LAN)

Pasos antes de dar por terminado un cambio:

1. Si el puerto 3000 está ocupado por un servidor viejo o roto (responde 500), detener ese proceso y levantar uno nuevo: `npm.cmd run dev -- -H 0.0.0.0 -p 3000`.
2. Verificar con curl que ambas direcciones responden `200` en `/` y en las rutas afectadas por el cambio.
3. No terminar la tarea dejando el puerto 3000 caído ni respondiendo errores.
4. No ejecutar `npm run build` con el servidor dev activo: comparten la carpeta `.next` y el build rompe los assets del dev (la página se ve como esqueleto HTML sin estilos, con CSS/JS en 404). Si ocurre: detener el dev, borrar `.next`, levantarlo de nuevo y verificar también los subrecursos `/_next/*`, no solo el HTML.
