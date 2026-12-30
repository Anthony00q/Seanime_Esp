<p align="center">
<a href="https://github.com/Anthony00q/Seanime_Esp">
<img src="docs/images/seanime-logo.png" alt="preview" width="70px"/>
</a>
</p>

<h1 align="center"><b>Seanime Esp</b></h1>

<p align="center">
<img src="docs/images/hero_mockup.png" alt="preview" width="100%"/>
  <b>Fork Multilingüe de Seanime (con foco principal en Español)</b> — Media server con interfaz web y app de escritorio para anime y manga
</p>

<p align="center">
  <strong>Español</strong> |
  <a href="./README.pt.md">Português</a> |
  <a href="./README.en.md">English</a>
</p>

<p align="center">
  <a href="https://github.com/5rahim/seanime">Proyecto Original</a> |
  <a href="https://seanime.app/docs">Documentación</a> |
  <a href="https://github.com/Anthony00q/Seanime_Esp/releases/latest">Última versión publicada</a> |
  <a href="https://seanime.app/docs/policies">Copyright</a>
</p>

<div align="center">
  <a href="https://github.com/Anthony00q/Seanime_Esp/releases/latest">
    <img src="https://img.shields.io/github/v/release/Anthony00q/Seanime_Esp?style=flat-square&color=blue" alt="versión" />
  </a>
  <a href="./seanime-web/src/locales/registry.json">
    <img src="https://img.shields.io/badge/Interfaz-multiling%C3%BCe-blue?style=flat-square" alt="Interfaz multilingüe" />
  </a>
</div>

<h5 align="center">
Si te gusta el proyecto, ¡deja una estrella en este y en el <a href="https://github.com/5rahim/seanime">repositorio original</a>! ⭐️
</h5>

> [!NOTE]
> El Seanime original ha entrado en modo de mantenimiento. Su creador está centrado ahora en [Caye](https://usecaye.com/), así que las actualizaciones del proyecto original se limitarán a corregir errores críticos. Por mi parte, seguiré manteniendo las traducciones de Seanime Esp e incorporando esas correcciones cuando pueda.

---

## ¿Qué es este fork?

Este es un **fork multilingüe** del proyecto [Seanime](https://github.com/5rahim/seanime) creado por [5rahim](https://github.com/5rahim).

**Objetivo:** Mantengo este fork para usar Seanime en español y compartir las traducciones con quien las necesite. También mantengo otros idiomas e incorporo las novedades del proyecto original cuando puedo.

**Estructura de ramas:**
- `main` → espejo puro del upstream (sin modificaciones)
- `traducciones` → rama de trabajo con las traducciones

> [!IMPORTANT]
> Seanime no proporciona, aloja ni distribuye contenido multimedia. Los usuarios son responsables de obtener contenido por medios legales y cumplir con las leyes locales. Las extensiones listadas en la app no están afiliadas con Seanime y pueden ser eliminadas si violan leyes de derechos de autor.

---

## Características

- **Multiplataforma**: Interfaz web y aplicación de escritorio para Windows, Linux y macOS, accesible desde dispositivos iOS y Android.
- **Seanime Denshi**: Cliente de escritorio con reproductor de video integrado basado en libmpv (soporte para subtítulos SSA/ASS, shaders y más).
- **Integración con AniList**: Explora y gestiona tus listas, descubre anime y manga.
- **Fuentes Personalizadas**: Soporte para añadir anime y manga que no están en AniList.
- **Gestión de Biblioteca**: Escaneo rápido e inteligente de archivos locales sin convenciones de nomenclatura estrictas ni estructuras de carpetas obligatorias.
- **Integración de Torrents**: Motor de búsqueda de torrents integrado a través de extensiones y soporte de descarga con qBittorrent, Transmission, TorBox, Real-Debrid, AllDebrid y Premiumize.
- **Streaming de Torrents**: Transmite torrents directamente al reproductor de video sin esperar a que se descarguen (soporta BitTorrent, TorBox, Real-Debrid, AllDebrid y Premiumize).
- **Streaming en Línea**: Ve anime desde fuentes en línea directamente en la aplicación a través de extensiones.
- **Descargas Automáticas**: Rastrea y descarga automáticamente nuevos episodios con filtros personalizables y funciones avanzadas (priorización, puntuación, retraso, etc.).
- **Catálogo de Extensiones**: Repositorio en la aplicación para instalar y gestionar extensiones para streaming en línea, fuentes de manga y proveedores de torrents.
- **Lector de Manga**: Lee capítulos desde tu biblioteca local o a través de extensiones con una interfaz unificada.
- **Transcoding y Direct Play**: Transmite tu biblioteca al navegador web de cualquier dispositivo con transcodificación al vuelo o reproducción directa.
- **Soporte para Reproductores Externos**: Integración perfecta con MPV, VLC y MPC-HC en el escritorio.
- **Integración con Reproductores Móviles**: Abre archivos y transmisiones en reproductores móviles (Outplayer, VLC, etc.) a través de intents o enlaces profundos.
- **Listas de Reproducción**: Crea y gestiona listas de reproducción para una experiencia continua de visualización.
- **Interfaz Personalizable**: Personaliza la interfaz con temas de color, imágenes de fondo y opciones de diseño.
- **Discord Rich Presence**: Muestra tu actividad de visualización automáticamente.
- **Modo sin Conexión**: Accede a tu biblioteca de anime y manga sin conexión a internet.
- **Calendario**: Rastrea los próximos lanzamientos y episodios perdidos.

---

## 📥 Cómo Empezar (Instalación)

Descarga el paquete para tu sistema operativo y arquitectura desde la [última versión publicada](https://github.com/Anthony00q/Seanime_Esp/releases/latest):

- **Seanime Denshi** (`seanime-denshi-…`): aplicación de escritorio que incluye el servidor y la interfaz web. Instala o ejecuta el paquete para tu plataforma.
- **Servidor Seanime** (`seanime-…`): descomprime el archivo, ejecuta el servidor y abre su interfaz en el navegador.

---

## 🌍 Idiomas y traducciones

En **Ajustes → App → Idioma** puedes ver los idiomas disponibles en tu versión. Para cambiarlo, elige un idioma y pulsa **Aplicar idioma**. Confirma con **Recargar página** en la web o **Reiniciar Seanime** en Denshi. Este cambio es independiente del botón **Guardar** de los ajustes del servidor.

El [registro de idiomas](seanime-web/src/locales/registry.json) indica qué idiomas están habilitados en el código actual. Los cambios de cada versión se recogen en el [changelog](CHANGELOG.md).

Las traducciones del fork cubren las principales pantallas web, las fechas y los calendarios, y textos nativos de Denshi como el menú de la bandeja. Pueden quedar textos pendientes, y el contenido propio de las extensiones no se traduce automáticamente.

- **Reportar un problema:** abre un [issue](https://github.com/Anthony00q/Seanime_Esp/issues) e indica el idioma, la versión y la pantalla afectada.
- **Contribuir:** consulta [Traducciones.md](Traducciones.md) para corregir textos o incorporar un idioma.

---

## Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| **Servidor** | [Go](https://go.dev/) |
| **Frontend** | [React](https://reactjs.org/), [Rsbuild/Rspack](https://rsbuild.rs/), [TanStack Router](https://tanstack.com/router) |
| **Escritorio** | [Electron](https://www.electronjs.org/) |

---

## Desarrollo y Build

Consulta la guía completa en [DEVELOPMENT_AND_BUILD.md](DEVELOPMENT_AND_BUILD.md).

---

## Créditos

Este proyecto es un fork de [Seanime](https://github.com/5rahim/seanime), creado por [5rahim](https://github.com/5rahim).

Si te gusta este proyecto, considera **sponsorizar al creador original**:

<p align="center">
  <a href="https://github.com/sponsors/5rahim">
    <img src="https://img.shields.io/static/v1?label=Sponsor&style=for-the-badge&message=%E2%9D%A4&logo=GitHub&color=%23fe8e86" alt="Sponsor" />
  </a>
</p>


---

> [!NOTE]
> Para consultas relacionadas con los derechos de autor, póngase en contacto con el responsable del mantenimiento utilizando la información de contacto que aparece en [EL SITIO WEB](https://seanime.app/docs/policies).
