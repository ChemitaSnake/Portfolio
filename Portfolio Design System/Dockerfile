# Portfolio 2026 — servidor de DESARROLLO con recarga en vivo.
# Sirve el design system tal cual (sin compilar: el JSX se transforma en el
# navegador con Babel standalone) y refresca la pestaña sola al guardar.
FROM node:20-alpine

# browser-sync = servidor estático que observa los archivos y recarga el navegador.
RUN npm install -g browser-sync@3.0.4

WORKDIR /app

# El código real llega por VOLUMEN (docker-compose lo monta), no se copia:
# así lo que edites en tu compu se ve al instante dentro del contenedor.

EXPOSE 3000

CMD ["browser-sync", "start", \
     "--server", ".", \
     "--startPath", "ui_kits/portfolio/index.html", \
     "--files", "**/*.html, **/*.jsx, **/*.css, **/*.js, assets/**/*", \
     "--host", "0.0.0.0", \
     "--port", "3000", \
     "--no-open", \
     "--no-ui"]
