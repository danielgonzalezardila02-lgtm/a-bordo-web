# Accesibilidad de A bordo

Auditoría de accesibilidad de **A bordo**, la web en Astro + Strapi del proyecto del curso. Objetivo: WCAG 2.2, niveles A y AA.
Fecha: 29 de noviembre de 2026. Autor: Daniel González, con Claude Code como agente de accesibilidad.

## Cómo se revisó

- **Páginas:** las 15 rutas de la web (`/`, `/viaje`, `/reservas`, `/presupuesto`, `/viajes`, `/explorar`, `/sugerencia`, `/cancelacion`, `/confirmacion`, `/perfil`, `/creditos` y los 4 estados de `/estados/*`), en un viewport de móvil de 390 × 844.
- **Automático:** axe-core 4.10 con las etiquetas `wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa` y `best-practice`.
- **Manual:**
  - Recorrido con Tab, comprobando si la barra fija tapa el foco.
  - Reflow a 320 px con el espaciado de texto del 1.4.12.
  - Árbol de accesibilidad de Chrome: encabezados, landmarks, nombres y roles.
  - Contraste calculado a partir de los tokens de `tokens.css`.
  - Revisión del código de los componentes.

**Resultado de axe: 0 errores en las 15 páginas, antes y después.** Las barreras que siguen las encontró la revisión manual. Ninguna herramienta automática las marcaba.

## Checkpoints 1 a 6

| Checkpoint | Comprobación | Resultado |
|---|---|---|
| **1. Color y contraste** | El significado no depende solo del color | ✅ Los estados (Confirmado, Pendiente, Cancelado, Requiere atención) llevan forma y texto. La barra del presupuesto usa relleno, medio relleno, borde discontinuo y borde liso, con leyenda y `aria-label`. |
| | Contraste de texto | ✅ Cobalto sobre marfil: 11,58:1. Texto de apoyo: 7,12:1. Crítico: 7,32:1. |
| | Contraste no textual | ⚠️ El tramo "comprometido" de la barra da 3,05:1 contra el fondo, justo por encima de 3:1. Los divisores (1,56:1) son decorativos y no aplica. El foco usa doble anillo (marfil y cobalto) y se ve sobre los dos fondos. |
| **2. Encabezados y landmarks** | Un H1 por página y `<title>` | ✅ Las 15 páginas tienen un solo H1 y un título propio ("Reservas · A bordo"). |
| | Orden de encabezados | ✅ No hay saltos de nivel. ⚠️ En Presupuesto, el H1 es "Coste final estimado" con estilo de etiqueta pequeña. |
| | Landmarks | ✅ `main` y `nav aria-label="Principal"` con `aria-current="page"`. ⚠️ No hay `header` ni `footer`; la portada hace de cabecera visual. |
| **3. Contenido** | Sin direccionalidad | ✅ No hay instrucciones del tipo "a la derecha" o "abajo". |
| | Lenguaje sesgado | ✅ No hay términos sesgados. El tono es de segunda persona y sin género ("Tienes libre la tarde"). |
| | Truncamiento y reflow | ✅ A 320 px y con espaciado aumentado no se corta texto ni aparece scroll horizontal. No hay `ellipsis` ni `line-clamp`. |
| **4. Imágenes** | Texto en imágenes | ✅ Los grabados y las fotos no llevan texto. |
| | Texto alternativo | ✅ Las fotos informativas tienen alt. Las fotos de tarjetas ya nombradas por su título llevan `alt=""`. ⚠️ Los grabados llevan alt descriptivo y hay que decidir si son decorativos (barrera 6). |
| **5. Botones y enlaces** | Sin botones deshabilitados | ✅ No hay ninguno. |
| | Enlace para navegar, botón para actuar | ❌ Las acciones eran enlaces (barrera 2, **corregida**). |
| | Nombres únicos y descriptivos | ⚠️ Barreras 4, 5 y 7. |
| **6. Formularios** | Etiquetas, placeholder y errores | ➖ No aplica: la web no tiene formularios. En Perfil, los ajustes se ven pero no se pueden editar (barrera 9). |

## Barreras

### 1. La barra de navegación tapa el foco del teclado (corregida)
- **Criterio:** 2.4.11 Foco no oscurecido (mínimo), AA, nuevo en WCAG 2.2.
- **Dónde:** en Perfil, al llegar con Tab a "Cerrar sesión" y "Créditos de imágenes", el foco queda **totalmente** detrás de la barra fija. En Inicio ("Ver el cambio") y Explorar queda tapado en parte.
- **Solución:** reservar el alto de la barra al desplazar la página con el foco.
  ```css
  html { scroll-padding-bottom: 112px; }
  ```
- **Capturas:** [01-foco-perfil.png](docs/accesibilidad/01-foco-perfil.png) (antes: el foco está en "Cerrar sesión" y no se ve) y [01-foco-perfil-despues.png](docs/accesibilidad/01-foco-perfil-despues.png).

### 2. Acciones hechas con enlaces (corregida)
- **Criterio:** 4.1.2 Nombre, función, valor (A) y 1.3.1.
- **Dónde:** "Cambiar al tren de las 12:15", "Deshacer el cambio", "Agregar al itinerario", "Cerrar sesión" y "Actualizar el viaje". Se ven como botones pero eran `<a>`, así que el lector de pantalla anunciaba "enlace" para algo que cambia el viaje.
- **Solución:** `Boton.astro` acepta `accion`. Con `accion`, genera un `<button>` dentro de un formulario. Sin `accion`, sigue siendo un enlace.
  ```astro
  {accion
    ? <form class="boton-form" action={href} method="get"><button type="submit" class:list={clases}><slot /></button></form>
    : <a class:list={clases} href={href}><slot /></a>}
  ```
- **Capturas:** [02-acciones.png](docs/accesibilidad/02-acciones.png) y [02-acciones-despues.png](docs/accesibilidad/02-acciones-despues.png).

### 3. El lector de pantalla lee "mil" en el billete (corregida)
- **Criterio:** 1.3.1 Información y relaciones (A) y comprensión del contenido.
- **Dónde:** el billete de Cancelación y Confirmación muestra "MIL → VCE". Leído en español, "MIL" suena como el número "mil" y "VCE" se deletrea.
- **Solución:** el código se mantiene visible para la vista, y el lector de pantalla recibe el nombre de la ciudad.
  ```astro
  <b aria-hidden="true">MIL</b><span class="sr-only">De Milán</span>
  ...
  <b aria-hidden="true">VCE</b><span class="sr-only">a Venecia</span>
  ```
- **Capturas:** [03-billete.png](docs/accesibilidad/03-billete.png) y [03-billete-despues.png](docs/accesibilidad/03-billete-despues.png). La vista no cambia.

### 4. Tarjetas iguales con distinto comportamiento (pendiente)
- **Criterio:** 2.4.4 Propósito de los enlaces, 3.2.4 Identificación coherente y 1.3.1.
- **Dónde:** en Explorar, las tres tarjetas se ven iguales y solo San Rocco es un enlace. Ese enlace envuelve toda la tarjeta, así que su nombre es "Scuola Grande di San RoccoVenecia, a 12 min de tu hotel15 € pendientes", todo pegado. En Viajes, la tarjeta de Europa es un enlace y la de Lisboa no.
- **Solución propuesta:** poner el enlace solo en el título y extender el área clicable con CSS. Las tarjetas sin destino deberían verse distintas o tener página propia.
  ```astro
  <article class="lugar">
    <img src={src} alt="" />
    <h3 class="t-sub"><a href={href} class="lugar__enlace">{t}</a></h3>
    <p class="t-apoyo">{d}</p><p class="t-etiqueta">{i}</p>
  </article>
  <style>.lugar { position: relative } .lugar__enlace::after { content: ''; position: absolute; inset: 0 }</style>
  ```
- **Captura:** [04-explorar.png](docs/accesibilidad/04-explorar.png).

### 5. El avatar "D" se llama "Ir a tu perfil" (pendiente, a criterio)
- **Criterio:** 2.5.3 Etiqueta en el nombre (A).
- **Dónde:** en Inicio, el círculo con "D" tiene `aria-label="Ir a tu perfil"`. Quien usa control por voz y dice "clic en D" no lo activa.
- **Solución propuesta:** `aria-label="D, tu perfil"`, o quitar el enlace, porque ya existe la pestaña Perfil en la barra.
- **Captura:** [05b-avatar.png](docs/accesibilidad/05b-avatar.png).

### 6. ¿Los grabados son decorativos o informativos? (criterio humano)
- **Criterio:** 1.1.1 Contenido no textual (A).
- **Dónde:** los grabados de portada llevan alt ("Grabado del Duomo de Milán", "Grabado de Santa Maria della Salute en Venecia") y se repiten en varias pantallas. Funcionan como ambientación: el mensaje está en el H1.
- **Propuesta:** dejarlos con `alt=""` y mantener el alt en las fotos que acompañan una sugerencia. axe no puede decidir esto.

### 7. Destinos que no coinciden con el texto (pendiente)
- **Criterio:** 2.4.4 Propósito de los enlaces (A).
- **Dónde:**
  - "Buscar alojamiento" lleva a Reservas, no a una búsqueda.
  - La pestaña "Asistente" lleva siempre a la sugerencia de San Rocco.
  - En Inicio, la foto de la sugerencia es Santa Maria della Salute, pero el enlace lleva a San Rocco.
- **Solución propuesta:** que el texto anuncie el destino real ("Ver reservas") o crear la pantalla que falta. La foto de Inicio debería ser la del lugar sugerido.

### 8. La navegación solo muestra iconos (pendiente)
- **Criterio:** buena práctica de usabilidad, relacionada con 3.3.2 y 1.3.3.
- **Dónde:** la barra muestra el texto solo de la pestaña activa. El nombre accesible está bien, pero hay que adivinar qué significan el avión, la brújula y la estrella. La estrella ("Asistente") es la más ambigua.
- **Solución propuesta:** mostrar siempre las etiquetas debajo de los iconos con texto pequeño.
- **Captura:** [06-nav.png](docs/accesibilidad/06-nav.png).

### 9. Ajustes que parecen editables y no lo son (para cuando exista el formulario)
- **Checkpoint 6.** En Perfil, "Cambios en reservas: activados" se lee como un ajuste, pero es texto. Cuando sea editable, debe ser un formulario con etiqueta visible y estado.
  ```html
  <fieldset>
    <legend>Avisos</legend>
    <label><input type="checkbox" role="switch" name="aviso-reservas" checked> Cambios en reservas</label>
    <label><input type="checkbox" role="switch" name="aviso-precio" checked> Cambios de precio</label>
  </fieldset>
  ```
- **Captura:** [08-perfil.png](docs/accesibilidad/08-perfil.png).

## Qué cambié y cuántas iteraciones necesité

| Barrera | Archivos | Iteraciones | Verificación |
|---|---|---|---|
| 1. Foco tapado | `src/styles/global.css` | **1** | Tab en las 15 páginas: 0 focos tapados (antes 3 páginas). |
| 2. Enlaces → botones | `src/components/Boton.astro`, `global.css` y 5 páginas | **2** | Árbol de accesibilidad con rol `button`. Se activan con Enter y con Espacio. axe sigue en 0. |
| 3. Billete MIL/VCE | `src/components/Billete.astro`, `global.css` (`.sr-only`) | **1** | El árbol de accesibilidad lee "De Milán / a Venecia / 2 mayo, 11:10 / 59 € pagados". La vista no cambia. |

Cada corrección tiene su commit en el repositorio.

## Dónde acertó la IA, dónde se equivocó y dónde hubo que ajustar

- **Acertó:** propuso `scroll-padding-bottom` para el 2.4.11 y funcionó a la primera. También acertó con el texto oculto para el billete.
- **Se equivocó y hubo que ajustar:** en la barrera 2, el primer CSS (`button.boton { border: 0 }`) le quitaba el borde al botón secundario "Deshacer el cambio". Lo detectamos al comparar las capturas y los estilos calculados (borde de 1px → 0px), y en la segunda iteración el reset pasó a `.boton`.
- **Compromiso aceptado:** al ser un prototipo sin backend, los botones envían un formulario GET y la URL termina en `?` (por ejemplo, `/confirmacion?`). En el producto real deberían ser `POST`.
- **Límites de la herramienta:** axe dio 0 errores con 3 barreras reales sin detectar. Para el lector de pantalla se verificó el árbol de accesibilidad de Chrome, no VoiceOver: falta escucharlo con VoiceOver (Cmd+F5) en Safari.
- **Criterio humano:**
  - si los grabados son decorativos (barrera 6);
  - si el avatar "D" incumple de verdad el 2.5.3 o es una inicial y no una etiqueta (barrera 5);
  - qué barreras arreglar primero.
  Prioricé las que impedían usar la web con teclado o lector de pantalla, frente a las de coherencia de contenido.

## Reflexión

El ejercicio estuvo muy bueno porque me obligó a mirar mi propio proyecto con otros ojos. Pensaba que A bordo era accesible porque lo había diseñado con cuidado, y el escaneo automático me daba la razón con cero errores, pero al probarlo con el teclado y pensando en un lector de pantalla aparecieron barreras que nunca había visto.

La IA me ayudó bastante a entender paso a paso cómo hacer cada cosa: cómo revisar cada checkpoint, qué criterio de WCAG aplicaba, cómo corregirlo en el código y hasta cómo usar git y subir el proyecto a GitHub, algo que no sabía hacer. También se equivocó: en una corrección le quitó el borde a un botón y tuve que pedir un ajuste. Por eso aprendí a no dar nada por bueno sin verlo en el navegador.

Hubo decisiones que tuvieron que ser mías: si los grabados son decorativos o informativos, cómo nombrar el avatar y qué barreras corregir primero. Me quedo con la idea de que la IA acelera mucho el trabajo, pero el criterio de diseño y la revisión final siguen siendo responsabilidad mía.
