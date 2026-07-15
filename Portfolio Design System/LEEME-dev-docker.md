# Portfolio 2026 — modo desarrollo con Docker 🐳

Corre tu portafolio en un contenedor y **el navegador se recarga solo** cada que
guardas un cambio en cualquier archivo (`.jsx`, `.css`, `.html`). El contenedor
lee esta misma carpeta como **volumen**, así que editas aquí y lo ves al instante.

## La forma fácil (doble clic)

1. Doble clic en **`iniciar-portfolio.bat`**.
2. Se abre solo en: <http://localhost:3000/ui_kits/portfolio/index.html>
3. Edita cualquier archivo, guarda, y el navegador se refresca solito.

## La forma manual (terminal)

Desde WSL, dentro de esta carpeta:

```bash
docker compose up -d      # arranca (la primera vez construye la imagen)
docker compose logs -f    # ver lo que hace
docker compose down       # apagar
```

La URL es siempre: **http://localhost:3000** (te lleva al portafolio).

## Cómo está armado

- **`Dockerfile`** — imagen `node:20-alpine` con `browser-sync` (servidor estático
  con recarga en vivo). No compila nada: el JSX se transforma en el navegador con
  Babel, igual que tu `index.html` ya lo hacía.
- **`docker-compose.yml`** — publica el puerto `3000` y monta ESTA carpeta como
  `/app` dentro del contenedor (modo dev). `restart: unless-stopped` hace que el
  contenedor vuelva solo si Docker se reinicia.

## Nota sobre WSL (importante)

Docker aquí vive dentro de **WSL (Ubuntu)**. WSL apaga su máquina virtual cuando
está inactiva un rato; si eso pasa, `localhost:3000` deja de responder hasta que
la despiertas. El botón **`iniciar-portfolio.bat`** la despierta y arranca todo
de nuevo. (Si quieres que NUNCA se duerma, se puede ajustar `~/.wslconfig`.)
