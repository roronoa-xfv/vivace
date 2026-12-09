# Ensamble Vivace: diagnóstico del sitio actual y propuesta técnica

Fecha del análisis: 8 de diciembre de 2026
Archivos analizados:

- `vivace_brochure_v3.html` (1.694 líneas): landing institucional con nosotros, estadísticas, 12 programas, precios, eventos, contacto, FAQ.
- `vivace_clientes.html` (691 líneas): catálogo de canciones para que el cliente arme su lista y la envíe por WhatsApp.

Ambos son archivos HTML únicos con CSS y JS embebidos, sin build, sin backend y con todos los datos escritos a mano dentro del JavaScript.

---

## 1. Resumen ejecutivo

1. **Hay dos fuentes de verdad del repertorio y no coinciden.** El brochure lista 12 programas y el catálogo de clientes 9. Solo 7 nombres de programa existen en ambos, y aun en esos el contenido difiere. Cerca de 64 canciones del brochure no se pueden elegir en el catálogo, y 62 canciones del catálogo no figuran en el brochure.
2. **Las cifras públicas no se pueden sostener con los datos del propio sitio.** "167+ canciones" no coincide con ningún conteo: el brochure tiene 141 entradas (con medleys y un "Y más…") y el catálogo 140 (con 2 duplicadas).
3. **El flujo de contratación no tiene confirmación real.** La pantalla de "¡Gracias! Tu selección fue enviada" aparece por un `setTimeout` de 800 ms después del clic, haya o no salido el mensaje. No queda registro del pedido en ningún lado.
4. **El catálogo tiene bugs funcionales:** la búsqueda rompe con caracteres especiales, hay canciones duplicadas, el nombre "obligatorio" no se valida y la fecha es texto libre.
5. **Accesibilidad y SEO están por debajo de lo mínimo:** zoom bloqueado en móvil, controles que no se pueden usar con teclado, labels sin asociar, contenido que depende de JS para verse y ninguna metaetiqueta para buscadores ni redes.

La recomendación es unificar el contenido en una sola fuente estructurada, generar ambas páginas desde esa fuente y agregar un backend mínimo para registrar las consultas.

---

## 2. Diagnóstico del contenido

### 2.1 Inconsistencias entre brochure y catálogo

| Programa | Brochure | Catálogo clientes | Observación |
|---|---|---|---|
| Postales Argentinas | 15 (tango + folklore + Himno) | 15 (solo tango) | La descripción habla de "tango y folklore", pero el catálogo no tiene folklore. Coinciden 5 temas. |
| Glamour en Movimiento | 15 | 19 | Brochure tiene Dancing Queen, Mamma Mia, Funkytown; catálogo tiene Night Fever, Uptown Funk, Happy, Bruno Mars, etc. |
| Pop Vibes | 13 | no existe | No se puede elegir ninguna canción de este programa. |
| A.D.N.: Argentina De Noche | 14 | 14 | Brochure abre con "Té para Tres"; catálogo con "De Música Ligera". |
| El Arte del Soundtrack | 5 | 5 | Coinciden. |
| De Amor y Tiempo | 14 | 13 | Brochure incluye "Perfect", que también está en Pop Vibes. |
| Ecos de una Era | 14 | 35 | La descripción menciona Stevie Wonder y Michael Jackson; el catálogo no tiene ninguno y en cambio tiene Beatles, Pink Floyd, U2, Doors, etc. |
| The Beatles: Yesterday & Forever | 11 (con 4 medleys) | no existe | Algunas canciones de Beatles aparecen sueltas en "Ecos de una Era" del catálogo. |
| Electro Dreams | 10 | no existe | |
| Magic Cinema | 11 | no existe | |
| Game Worlds | 4 (incluye "Y más…") | no existe | "Y más…" no es una canción: es un placeholder publicado. |
| Leyendas del Rock | 15 | 14 | Brochure tiene Kashmir y Smoke on the Water; el catálogo no. |
| Luces del Presente | no existe | 18 | Programa que solo vive en el catálogo. Incluye "Chiquitita" (ABBA, 1979), que no encaja con el nombre. |
| Repertorio extra | no existe | 7 | Clásicos (Pachelbel, Vivaldi, Mozart) que el brochure nunca menciona como programa. |

Conclusión: el cliente ve 12 programas en el brochure, hace clic en "Elegí tu música" y encuentra otro repertorio. Esto genera pedidos de canciones que quizás ya no estén en el repertorio, o la omisión de canciones que sí lo están. **Hay que definir con el ensamble cuál es el repertorio vigente**: el código no permite saber cuál de las dos versiones es la correcta.

### 2.2 Duplicados y errores de datos

- **Duplicados en el catálogo:** "Comfortably Numb" (ids 111 y 148) y "Hotel California" (ids 102 y 149) aparecen en "Ecos de una Era" y "Leyendas del Rock". Un cliente puede seleccionar la misma canción dos veces y el mensaje la repite.
- **Duplicado en el brochure:** "Perfect" en Pop Vibes y en De Amor y Tiempo.
- **Atribuciones incorrectas en el catálogo** (verificadas):
  - "Pronta Entrega" y "Luna de Miel en la Mano" figuran como de Patricio Rey y sus Redonditos; son de **Virus** ([Wikipedia: Una luna de miel en la mano](https://en.wikipedia.org/wiki/Una_luna_de_miel_en_la_mano), [KaraFun: Virus – Pronta entrega](https://www.karafun.com/karaoke/virus/pronta-entrega/)). Además el título correcto es "Una luna de miel en la mano".
  - "Nos Siguen Pegando Abajo" figura como de Pappo; es de **Charly García** (álbum *Clics modernos*, 1983) ([Wikipedia: Clics modernos](https://en.wikipedia.org/wiki/Clics_modernos)).
  - "Mujer Amante" figura como de Roque Narvaja; es de **Rata Blanca** (1990) ([rock.com.ar](https://rock.com.ar/esenciales/esenciales-mujer-amante)).
- **El campo `autor` mezcla criterios:** a veces es el compositor (Gardel, Piazzolla, Pachelbel), a veces el intérprete ("Nada" → Julio Sosa, que la popularizó pero no la compuso), a veces ambos ("Céline Dion / James Horner") y a veces está en inglés ("Various Composers"). Conviene separar `interprete` y `compositor`.
- **Formato de títulos inconsistente en el brochure:** en algunos programas el artista va en el título ("Faded · Alan Walker"), en otros no.
- **Etiquetas (`tags`) incompletas:** la mayoría de las canciones tiene `tags: []`. El catálogo no las usa para filtrar, solo las muestra.
- **IDs con huecos** (35–39, 56, 59, 124–129, 133–139, 154–199): no es un error, pero indica edición manual sin control.

No revisé una por una las 200 atribuciones: verifiqué las que me resultaron dudosas. Recomiendo que el ensamble valide el listado completo al migrarlo.

### 2.3 Cifras y textos a revisar

- **"12 programas temáticos, más de 167 canciones"** (pilares y estadísticas): la suma de ambos archivos sin duplicados da unas 200 entradas, pero ninguna fuente individual llega a 167. La cifra debería calcularse automáticamente desde los datos.
- **"1 hora de música por evento" como estadística animada:** el contador cuenta de 0 a 1 y muestra "0 hora" mientras carga. No aporta como métrica.
- **"4 músicos profesionales"** y la oferta de Dúo/Trío: correcto, pero no se aclara qué instrumentos integran cada formación.
- **Placeholders de fecha vencidos:** ambos formularios dicen "Ej: 15 de agosto de 2025".
- **"Desde enero de 2025" / "Desde 2025":** dato que no puedo verificar; dejarlo en un solo lugar configurable.
- **Badge "Más elegido ✦ Recomendado"** del Cuarteto: está en el CSS (`content:`), no en el HTML, así que lectores de pantalla y buscadores no lo ven. Además, "más elegido" es una afirmación que debería poder sostenerse.
- **Precios en pesos escritos en tres lugares** (tarjetas, `<select>` del formulario y nada que indique vigencia). Con inflación, quedan desactualizados rápido. Hace falta una fecha de vigencia y una sola fuente.
- **Dos números de contacto:** WhatsApp 387 404‑3274 y teléfono 387 251‑8845. Si es intencional, aclarar a quién corresponde cada uno.
- **"Postales Argentinas" abre con "Himno Nacional Argentino (intro)":** conviene confirmar si es un ítem elegible o parte del show.

---

## 3. Diagnóstico del código

### 3.1 Arquitectura general (ambos archivos)

- **Todo hardcodeado en el JS:** canciones, programas, precios, FAQ, número de WhatsApp (en 5 lugares entre ambos archivos), músicos. Cualquier cambio exige editar HTML a mano y en dos archivos.
- **Sin separación de responsabilidades:** CSS, HTML, datos y lógica en un único archivo de 40–60 KB.
- **Dos sistemas de diseño distintos:** el brochure usa Cinzel + Cormorant + Lato y tokens `--deep/--wood/--gold`; el catálogo usa Josefin Sans + Cormorant y tokens `--mahogany/--wood/--gold` con valores de color diferentes (`--gold: #c8a24a` vs `#c9a84c`). La marca se ve distinta en cada página.
- **Manejadores `onclick` inline** en todo el markup: dificulta testear, reutilizar y aplicar una CSP.
- **Renderizado con `innerHTML` y template strings:** en el brochure los datos se insertan **sin escapar** (`p.name`, `p.desc`, `p.songs`, `f.q`, `f.a`). Hoy el riesgo es bajo porque los datos son estáticos, pero si el contenido pasa a un CMS o a una base de datos, se convierte en una vía de XSS.
- **Sin control de versiones evidente** (el nombre `_v3` sugiere versionado por archivo).

### 3.2 `vivace_clientes.html`: bugs concretos

| # | Problema | Ubicación | Impacto |
|---|---|---|---|
| 1 | La regex de resaltado se construye con `esc(q)` (escape HTML), no con escape de regex. Buscar `(`, `?`, `+`, `*` o `[` lanza `SyntaxError` y el catálogo deja de renderizar. Ejemplo real: al tipear "Nada (tango)", en cuanto se escribe "nada (" la regex queda con un paréntesis sin cerrar y el catálogo no se actualiza. Además, en búsquedas que sí compilan, `?` o `.` se interpretan como operadores y resaltan texto que no corresponde. | `renderCard`, líneas 530–531 | Alto |
| 2 | El resaltado se aplica sobre el texto **ya escapado**: buscar "amp", "quot" o "lt" puede insertar `<span>` dentro de una entidad HTML y romper el texto. | `renderCard` | Medio |
| 3 | `toggleProg` busca `pg-${prog}` con el texto crudo, pero el id se generó con `esc(prog)`. Hoy funciona porque ningún nombre de programa tiene `& " < >`; el primer programa que los incluya (por ejemplo "Rock & Pop") deja de colapsar. Los ids además contienen espacios, puntos y dos puntos, lo que no es HTML válido. | `renderCatalog` / `toggleProg`, líneas 509–551 | Medio (latente) |
| 4 | `esc()` no escapa la comilla simple, y se usa dentro de `onclick="setFilter('…')"` y `onclick="toggleProg('…')"`. Un programa con apóstrofo rompe el JS. | `buildFilters`, `renderCatalog` | Medio (latente) |
| 5 | La pantalla de éxito se muestra con `setTimeout(showSuccess, 800)` al hacer clic en el enlace de WhatsApp. No hay forma de saber si el mensaje se envió (el usuario puede no tener WhatsApp, cerrar la pestaña o no tocar "Enviar"). Además se vacía la selección con "Elegir canciones nuevamente". | líneas 643–650 | Alto |
| 6 | El nombre figura como obligatorio (`*`) pero no se valida: si está vacío, el mensaje sale con el texto literal "[tu nombre]". El brochure sí valida el nombre; el catálogo no. | `buildWALink` | Alto |
| 7 | Fecha como texto libre: no se puede validar, ordenar ni chequear disponibilidad. | `#fieldFecha` | Medio |
| 8 | Teléfono como `type="text"` sin validación de formato. | `#fieldTel` | Bajo |
| 9 | Canciones duplicadas seleccionables (ver 2.2). | `SONGS` | Medio |
| 10 | Búsqueda sensible a tildes: "adios" no encuentra "Adiós Nonino", "rapsodia" tampoco nada útil. | `renderCatalog` | Medio |
| 11 | La selección no persiste: un refresh o volver atrás pierde toda la lista. | estado `selected` | Medio |
| 12 | El orden de la lista enviada es el orden del array, no el orden en que el cliente eligió ni uno que pueda reordenar. | `renderModal`, `goToSend` | Bajo |
| 13 | Uso de `alert()` para validar. Inconsistente con el toast del brochure. | `goToSend` | Bajo |
| 14 | Indicador de pasos desalineado: el paso 2 "Tu lista" se activa al entrar al formulario de envío, no al abrir la lista; el paso 3 solo se marca con la falsa confirmación. | `setStep` | Bajo |
| 15 | Pantalla de bienvenida que bloquea el catálogo hasta un clic: el contenido no se renderiza sin interacción, no es indexable y no admite enlaces directos (por ejemplo, a un programa). | `startApp` | Medio |
| 16 | Código muerto: `data-f` en los filtros no se usa; el bloque `if (document.readyState === 'complete') {}` está vacío. | líneas 471, 686–688 | Bajo |
| 17 | Sin límite ni guía de cantidad: un show es "hasta 1 hora", pero se pueden elegir 140 canciones. | — | Medio |

### 3.3 `vivace_brochure_v3.html`: problemas concretos

- **Datos sin escapar** en `renderProgramas` y `renderFAQ` (ver 3.1).
- **`observeReveal()` se llama tres veces** (desde `renderProgramas`, `renderFAQ` y el init), creando tres `IntersectionObserver` que observan los mismos elementos.
- **Contenido invisible sin JS:** todo lo que tiene `.reveal` arranca con `opacity: 0`. Si el JS falla o tarda, secciones enteras no se ven. Lo mismo con programas y FAQ, que se generan por JS: no están en el HTML inicial.
- **No respeta `prefers-reduced-motion`.** Hay animaciones de entrada, contadores y pulsos en todas las secciones.
- **La tarjeta de programa tiene `cursor: pointer`** pero solo el botón interno la abre.
- **Enlace a `vivace_clientes.html` relativo y con `target="_blank"`**: depende de que ambos archivos estén en la misma carpeta y abre otra pestaña sin necesidad.
- **Desktop y móvil tienen menús distintos:** el móvil incluye "Eventos" y el de escritorio no.
- **El formulario de contacto duplica el del catálogo** con otros campos (incluye "Formación", no incluye canciones) y otra lógica de armado del mensaje.
- **Inconsistencia en el uso de `noopener`:** ningún `target="_blank"` lo declara. Los navegadores actuales lo aplican por defecto, pero conviene explicitarlo.

### 3.4 Accesibilidad (ambos)

- `maximum-scale=1.0` en el viewport del catálogo **bloquea el zoom** en algunos navegadores móviles. Incumple WCAG 1.4.4.
- **Elementos interactivos que no son botones:** tarjetas de canción, encabezados de programa y el menú hamburguesa son `<div onclick>`. No reciben foco ni responden a Enter/Espacio. Las tarjetas no exponen el estado seleccionado (`aria-pressed`).
- **Labels sin `for`/`id`:** ningún `<label>` está asociado a su campo.
- **Modal sin gestión de foco**, sin cierre con Escape y sin `role="dialog"`.
- **Emojis como íconos** sin texto alternativo (🎻🎻🎼 para "Trío", 💬 para WhatsApp): los lectores de pantalla los leen literalmente.
- **Contraste bajo** en varios textos (por ejemplo `rgba(245,238,217,.25)` sobre fondo oscuro en el footer y `.35` en la nota de precios). No lo medí con herramienta; a simple vista está por debajo de 4.5:1.

### 3.5 SEO, performance y operación

- **Sin `meta description`, Open Graph, Twitter Card, favicon ni `canonical`.** Al compartir el link por WhatsApp o Instagram no aparece vista previa.
- **Sin datos estructurados** (`MusicGroup` / `LocalBusiness` de schema.org) para aparecer en búsquedas locales de "cuarteto de cuerdas Salta".
- **Sin sitemap ni robots.txt.**
- **Programas, FAQ y catálogo se generan por JS:** el contenido clave no está en el HTML que reciben los buscadores.
- **5 familias tipográficas de Google Fonts** entre ambos archivos (3 en uno, 2 en el otro), cargadas desde terceros sin `font-display` controlado más allá del parámetro `swap`.
- **Sin analítica:** no hay forma de saber cuántas personas visitan, cuántas arman una lista ni cuántas tocan "Enviar".
- **Sin registro de consultas:** todo depende del historial de WhatsApp del celular del ensamble.
- **Política de privacidad ausente:** el sitio pide nombre y teléfono. Si se empiezan a guardar datos personales, en Argentina aplica la Ley 25.326 de Protección de Datos Personales; conviene que un profesional confirme qué se necesita publicar.

---

## 4. Mejoras a aplicar

Ordenadas por prioridad. Las de prioridad 1 corrigen errores visibles para el cliente; las de 2 sientan la arquitectura; las de 3 pulen.

### Prioridad 1: correcciones inmediatas

1. **Definir con el ensamble el repertorio vigente** (programas, canciones, intérprete, compositor) y corregir las atribuciones erróneas.
2. **Eliminar duplicados:** una canción existe una sola vez y se asocia a uno o varios programas.
3. **Escapar la búsqueda como regex** (`q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')`) y resaltar sobre el texto plano, no sobre el escapado. Normalizar tildes con `normalize('NFD')` para buscar sin acentos.
4. **Validar el formulario del catálogo:** nombre obligatorio, teléfono con formato, fecha con `type="date"` y mínimo = hoy. Deshabilitar el botón de envío hasta que sea válido.
5. **Reemplazar la falsa confirmación** por un texto honesto ("Se abrió WhatsApp con tu mensaje. Si no se abrió, copiá el texto acá") y un botón para copiar el mensaje. La confirmación real llega con el backend (prioridad 2).
6. **Quitar `maximum-scale=1.0`** del viewport.
7. **Actualizar placeholders de fecha** y revisar la cifra "167+".

### Prioridad 2: arquitectura mantenible

8. **Una sola fuente de datos estructurada** para programas, canciones, precios, formaciones, FAQ, músicos y datos de contacto (archivos JSON/YAML/Markdown validados con esquema, o un CMS). Ambas páginas se generan desde ahí.
9. **Modelo de datos propuesto:**
   - `Cancion { id (slug), titulo, interprete, compositor, generos[], duracionAprox?, activa }`
   - `Programa { id (slug), nombre, descripcion, emoji/icono, orden, canciones: id[] }`
   - `Formacion { id, nombre, musicos, instrumentos[], precio, moneda, vigenteDesde }`
   - `FAQ { pregunta, respuesta (markdown), orden }`
   - `Contacto { whatsapp, telefono, instagram }` (un solo lugar)
10. **IDs como slugs** (`postales-argentinas`, `comfortably-numb`), generados una vez y usados en URLs, DOM y estado.
11. **Componentes reutilizables** en lugar de template strings: tarjeta de canción, grupo de programa, tarjeta de precio, formulario de contacto, layout común (nav/footer).
12. **Un solo sistema de diseño:** unificar tokens de color y tipografías en un archivo de estilos compartido.
13. **Renderizado estático del contenido** (HTML generado en build) y JS solo para la interactividad del selector. Así el sitio funciona y se indexa aunque el JS falle.
14. **Backend mínimo para consultas:** el formulario guarda el pedido (datos + canciones) en una base de datos, notifica al ensamble por email y recién entonces muestra la confirmación con un número de pedido. WhatsApp queda como canal adicional, no como único registro.
15. **Unificar los dos formularios** (contacto del brochure y envío del catálogo) en uno solo, con la selección de canciones como paso opcional.
16. **Precios con fecha de vigencia** visible y editables desde la fuente de datos.

### Prioridad 3: calidad

17. **Accesibilidad:** `<button>` reales con `aria-pressed`, labels asociados, modal accesible (`<dialog>` nativo), textos alternativos para íconos, contraste AA, `prefers-reduced-motion`.
18. **SEO:** meta description, Open Graph con imagen del ensamble, favicon, JSON-LD `MusicGroup`, sitemap, una URL por programa.
19. **Persistir la selección** en `localStorage` y permitir compartirla por URL (`?c=slug1,slug2`).
20. **Performance:** autohospedar las fuentes, reducir familias, imágenes optimizadas cuando se sumen fotos.
21. **Analítica respetuosa de la privacidad** con eventos: vista de programa, canción agregada, envío de formulario.
22. **Tests:** unitarios para búsqueda, armado del mensaje y validaciones; un test end‑to‑end del flujo elegir → enviar.
23. **Repositorio Git + despliegue automático** desde la rama principal, con previews por cambio.

---

## 5. Nuevas funcionalidades posibles

Agrupadas por valor para el negocio. Ninguna es necesaria para el lanzamiento; las marcadas con ★ son las que más impacto tendrían con menos esfuerzo.

### Para el cliente

- ★ **Muestras de audio o video** por programa o canción (fragmentos cortos o videos de Instagram/YouTube embebidos). Hoy el cliente elige sin escuchar cómo suena el cuarteto.
- ★ **Selección por momento del evento** (casamientos): ingreso, ceremonia, firma, salida, cóctel, vals. El cliente asigna canciones a cada momento y el mensaje sale ordenado.
- ★ **Estimador de duración:** con una duración aproximada por canción, mostrar "tu selección dura ~48 min de 60". Requiere cargar duraciones.
- **Galería de fotos y videos** de presentaciones.
- **Testimonios** de clientes (solo reales, con permiso).
- **Pedido de canción fuera de repertorio** como campo específico, con aviso de que puede tener costo de arreglo (ya lo dice la FAQ).
- **Cotizador:** formación + fecha + localidad → precio estimado con recargos por traslado, si el ensamble define reglas.
- **Descarga del pedido en PDF** como comprobante.

### Para el ensamble

- ★ **Panel de administración** (o CMS) para editar repertorio, precios, FAQ y fotos sin tocar código.
- ★ **Bandeja de consultas:** lista de pedidos con estado (nueva, contactada, señada, confirmada, realizada), fecha, formación y canciones.
- **Calendario de disponibilidad:** marcar fechas ocupadas y que el formulario avise si la fecha está tomada. Más adelante, integración con Google Calendar.
- **Seña online** con Mercado Pago (link de pago o Checkout) para confirmar la reserva, coherente con el proceso descrito en la FAQ ("confirmás con una seña").
- **Hoja de ruta del evento:** a partir del pedido confirmado, generar el setlist ordenado para los músicos.
- **Estadísticas de repertorio:** canciones más pedidas, programas más vistos, para decidir qué arreglar a continuación.
- **Notificaciones automáticas por WhatsApp** vía WhatsApp Business Platform (API oficial de Meta). Tiene costos por conversación y requisitos de verificación; evaluar solo si el volumen lo justifica.

---

## 6. Stack tecnológico recomendado

### 6.1 Criterios

- El sitio es mayormente **contenido** (brochure, programas, FAQ) con **una isla interactiva** (el selector de canciones) y **un formulario**.
- El equipo que lo mantiene es chico y el contenido lo debería poder editar alguien del ensamble.
- Tráfico bajo o moderado, presupuesto acotado: hosting gratuito o casi gratuito.
- Importa el SEO local y la carga rápida en celulares, que es desde donde llegan los links de Instagram y WhatsApp.

### 6.2 Recomendación

| Capa | Elección | Justificación |
|---|---|---|
| Framework | **Astro 6** + TypeScript | Genera HTML estático por defecto y solo envía JS a los componentes interactivos ("islas"). Encaja exacto con este sitio: mucho contenido, un selector interactivo. La versión 6 salió en marzo de 2026 ([blog de Astro](https://astro.build/blog/astro-6), [changelog de Netlify](https://www.netlify.com/changelog/2026-03-10-astro-6.md)). |
| Contenido | **Content Collections** de Astro con esquemas Zod | Los datos viven en archivos JSON/YAML/Markdown versionados en Git y se validan en el build: un campo faltante, un id duplicado o una referencia a una canción inexistente frenan el deploy en lugar de llegar a producción. Resuelve de raíz las inconsistencias de la sección 2. |
| Edición sin código | **Keystatic** (CMS basado en Git) | Da una interfaz de edición para el ensamble que escribe en los mismos archivos del repo, sin base de datos extra. Tiene guía oficial de integración con Astro ([docs de Astro](https://docs.astro.build/es/guides/cms/keystatic)). Alternativa: Decap CMS. |
| Interactividad | **Preact** (o Svelte) para la isla del selector | Liviano, suficiente para búsqueda, filtros, selección y formulario. El resto del sitio no carga framework de UI. |
| Estilos | CSS con custom properties (tokens unificados) o **Tailwind CSS** | El diseño actual ya está en CSS con variables; migrarlo a un archivo de tokens compartido es lo más directo. Tailwind es opcional si el equipo ya lo conoce. |
| Formularios / backend | **Astro Actions** en modo servidor (endpoint serverless) | Valida en el servidor con el mismo esquema Zod que el cliente, guarda el pedido y dispara la notificación. Evita montar un backend separado. |
| Base de datos | **Cloudflare D1** (SQLite) o **Supabase** (Postgres) | D1 si se despliega en Cloudflare (todo en un proveedor). Supabase si se quiere panel de datos y autenticación listos para la bandeja de consultas. Para el volumen esperado, ambos tienen plan gratuito; conviene revisar los límites vigentes al momento de contratar. |
| Email transaccional | **Resend** o similar | Aviso al ensamble por cada consulta nueva y copia al cliente. |
| Hosting | **Cloudflare Pages/Workers** o **Netlify** | Deploy automático desde Git, previews por cambio, HTTPS y CDN. Cloudflare adquirió al equipo de Astro en enero de 2026 ([comunicado de Cloudflare](https://www.cloudflare.com/press/press-releases/2026/cloudflare-acquires-astro-to-accelerate-the-future-of-high-performance-web-development/)), lo que hace esperable buena integración; Astro sigue siendo open source y despliega igual en otros proveedores. |
| Pagos (fase posterior) | **Mercado Pago** | Medio de pago dominante en Argentina para señas. |
| Calidad | Vitest (unitarios), Playwright (E2E), ESLint + Prettier, Lighthouse CI | Cubre los bugs detectados en búsqueda y validación, y controla accesibilidad y performance en cada cambio. |
| Analítica | Plausible, Umami o Cloudflare Web Analytics | Sin cookies de terceros; alcanza para medir el embudo visita → selección → envío. |

### 6.3 Alternativas descartadas

- **Next.js / Nuxt:** válidos, pero envían más JS por defecto y suman complejidad (SSR, routing de app) que este sitio no necesita.
- **WordPress:** resuelve la edición, pero el selector interactivo y la validación de datos quedan como agregados; además requiere mantenimiento de plugins y seguridad.
- **Seguir con HTML único:** sirve como prototipo (y lo cumple), pero ya produjo las inconsistencias de la sección 2. No escala a dos páginas con datos compartidos.
- **SPA pura (React/Vite):** pierde SEO y carga inicial, que son críticos para un negocio que vive de búsquedas locales y links compartidos.

### 6.4 Estructura de proyecto sugerida

```text
vivace/
├─ src/
│  ├─ content/
│  │  ├─ canciones/        # un archivo por canción o un JSON único
│  │  ├─ programas/        # un .md por programa (descripción + ids de canciones)
│  │  ├─ formaciones.json
│  │  ├─ faq/
│  │  └─ config.ts         # esquemas Zod
│  ├─ components/
│  │  ├─ SongPicker.tsx    # isla interactiva (Preact)
│  │  ├─ ProgramCard.astro
│  │  ├─ PriceCard.astro
│  │  └─ ContactForm.tsx
│  ├─ layouts/Base.astro   # head SEO, nav, footer
│  ├─ pages/
│  │  ├─ index.astro       # brochure
│  │  ├─ repertorio/index.astro
│  │  ├─ repertorio/[programa].astro
│  │  └─ gracias.astro     # confirmación real con número de pedido
│  ├─ actions/index.ts     # enviarConsulta: validar, guardar, notificar
│  ├─ lib/whatsapp.ts      # armado del mensaje (testeable)
│  └─ styles/tokens.css
├─ keystatic.config.ts
├─ tests/
└─ astro.config.mjs
```

---

## 7. Plan de trabajo sugerido

| Fase | Alcance | Resultado |
|---|---|---|
| 0. Contenido | Validar con el ensamble repertorio, atribuciones, precios y textos. | Un único listado aprobado. |
| 1. Migración | Proyecto Astro, colecciones con esquemas, brochure y catálogo generados desde los datos, diseño unificado, accesibilidad y SEO base. | Sitio estático equivalente al actual, sin bugs ni inconsistencias. |
| 2. Consultas | Action de envío, base de datos, email, confirmación real, WhatsApp como canal secundario. | Cada consulta queda registrada. |
| 3. Edición | Keystatic para repertorio, precios y FAQ. | El ensamble actualiza contenido sin programador. |
| 4. Extras | Muestras de audio, momentos del evento, estimador de duración, calendario, seña con Mercado Pago. | Según prioridades del negocio. |

---

## 8. Datos que no pude verificar

- Cuál de los dos repertorios (brochure o catálogo) es el vigente.
- El origen de la cifra "167+ canciones".
- Si los precios publicados están actualizados.
- La fecha de inicio del ensamble ("enero de 2025") y la composición de cada formación.
- Las atribuciones de canciones que no señalé en 2.2: no las revisé una por una.
- Los límites actuales de los planes gratuitos de Cloudflare, Netlify, Supabase y Resend: cambian seguido y hay que revisarlos al contratar.
