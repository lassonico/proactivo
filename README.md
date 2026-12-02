# Proactivo Soluciones Financieras

Sitio web corporativo de **Proactivo Soluciones Financieras**, una empresa que ofrece crédito por descuento de nómina pensional a pensionados de todos los fondos de pensión en Colombia (Colpensiones, Porvenir, Colfondos, Protección, Skandia, Casur, Fopep, entre otros).

El sitio es estático, ligero y 100% responsive, construido con HTML, CSS y JavaScript puro, sin frameworks ni proceso de compilación.

## Características

- **Landing page** con hero, beneficios, simulador de crédito, cómo funciona, requisitos, testimonios y llamados a la acción.
- **Simulador de crédito** con cálculo de cuota por sistema de amortización francesa, tasas de 1.4% NMMV (sin reportes negativos) y 1.9% NMMV (con reportes), plazos hasta 180 meses y tabla de amortización detallada.
- **Blog** con filtro por categorías (Libranzas, Pensionados, Educación financiera, Seguridad, Comparativos).
- **Herramientas financieras** en el blog: calculadora de cuota, capacidad de pago y simulador de presupuesto.
- **Página Nosotros** con historia, misión, visión, valores y equipo.
- **Preguntas frecuentes** con acordeón interactivo.
- **Páginas legales**: términos y condiciones, política de tratamiento de datos personales y política de privacidad.
- **Diseño responsive** con navegación móvil, animaciones de scroll reveal y contadores animados.
- **Accesibilidad** mediante atributos ARIA, navegación por teclado y foco visible.

## Tecnologías

- HTML5
- CSS3 (variables, flexbox, grid, media queries)
- JavaScript (ES6, sin dependencias)
- Google Fonts — Plus Jakarta Sans

No requiere `npm`, bundlers ni servidor de aplicaciones: se puede servir como cualquier sitio estático.

## Estructura del proyecto

```
app/
├── index.html                # Página principal (landing + simulador + contacto)
├── quienes-somos.html        # Página institucional (historia, misión, equipo)
├── blog.html                 # Blog y herramientas financieras
├── preguntas-frecuentes.html # Preguntas frecuentes
├── condiciones.html          # Términos y condiciones
├── politica.html             # Política de tratamiento de datos personales
├── privacidad.html           # Política de privacidad
├── styles.css                # Estilos de la landing y páginas generales
├── styles-nosotros.css       # Estilos de la página Nosotros
├── blog.css                  # Estilos del blog y herramientas
├── preguntas.css             # Estilos de preguntas frecuentes
├── scripts.js                # Lógica de la landing (simulador, navegación, animaciones)
├── script-nosotros.js        # Lógica de la página Nosotros
├── script-blog.js            # Lógica del blog y calculadoras
└── img/                      # Logos, iconos e imágenes (SVG/PNG)
```

## Cómo ejecutar

Al ser un sitio estático, basta con abrir `index.html` en el navegador. Para una experiencia óptima (rutas relativas y fuentes) se recomienda servir la carpeta con un servidor local:

```bash
# Opción 1: Python
python -m http.server 8080

# Opción 2: Node.js
npx serve .

# Opción 3: PHP
php -S localhost:8080
```

Luego abra `http://localhost:8080` en el navegador.

## Personalización

- **Datos de contacto**: teléfono y WhatsApp están definidos en `index.html` (sección de contacto) en los enlaces `tel:` y `wa.me`.
- **Redes sociales**: los enlaces a Facebook e Instagram están en el pie de página de cada archivo HTML.
- **Tasas del simulador**: los valores de las tasas NMMV se configuran en los `input[name="tasa"]` de `index.html` y se procesan en `scripts.js`.
- **Colores y tipografía**: las variables de diseño (colores, espaciados, fuentes) están centralizadas en el bloque `:root` de `styles.css`.
- **Contenido del blog**: las tarjetas y categorías se editan directamente en `blog.html`.

## Despliegue

El sitio puede publicarse en cualquier hosting estático, por ejemplo:

- Netlify
- Vercel
- GitHub Pages
- Cloudflare Pages

Solo es necesario subir el contenido de esta carpeta (sin proceso de build).

## Créditos

Desarrollado con 💙 por [soynico.click](https://soynico.netlify.app).

© 2026 Proactivo Soluciones Financieras. Todos los derechos reservados.
