# A Pique

Juego de cartas de bazas para 2 a 8 personas, cada una con su móvil. Dices cuántas bazas vas a ganar: si fallas, entra agua. Cuando un barco llega a 6 goteras se va a pique y gana quien tenga menos. En español y en inglés, donde se llama **Sunk**.

Es un juego original de Myrmidon Games basado en la mecánica tradicional de la pocha.

## Publicarlo

`index.html` lleva todo dentro: se sube tal cual a cualquier alojamiento estático. Las tipografías se cargan de Google Fonts.

## Cambiar algo

Edita los archivos de `src/` y ejecuta `python3 build.py`, que vuelve a generar `index.html`.

| Archivo | Contenido |
| --- | --- |
| `src/shell.html` | Estructura y estilos |
| `src/art.js` | Escenas, emblemas, barcos, cartas y rótulo, dibujados por código |
| `src/app.js` | Textos en los dos idiomas, reglas, conexión y pantallas |

El nombre en cada idioma está en `NOMBRE`, dentro de `src/app.js`. El rótulo dibujado está en `src/art.js`.

## Partida en línea

Quien crea la partida reparte y lleva la cuenta; los demás entran con un código de 5 letras o con el enlace `https://vuestra-web/a-pique/#CODIGO`. Cada móvil recibe solo sus cartas. Los mensajes van por un servidor MQTT público y gratuito, como en La Urna, cifrados con una clave que sale del código. No hay garantía de servicio: para un uso serio, cambia `BROKERS` en `src/app.js` por uno vuestro.

Para probarlo entre pestañas, sin internet: `python3 -m http.server` y abre `http://localhost:8000/?red=local`.
Con internet de verdad en un solo ordenador: abre dos pestañas con `?prueba=1` y `?prueba=2`.

## Si alguien se va

- Si sale el anfitrión, otra persona conectada pasa a serlo y la ronda empieza de nuevo. Si se queda sin conexión, a los demás les sale «Seguir sin el anfitrión».
- Si vuelve el anfitrión anterior, entra como invitado: manda la copia de la partida con el número `ep` más alto.
- Si sale un invitado a mitad de partida, su barco lo lleva el móvil.
