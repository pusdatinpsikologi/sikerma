FROM nginx:alpine

COPY --from=sikerma-app /var/www/sikerma/public /var/www/sikerma/public
COPY docker/nginx/default.conf /etc/nginx/conf.d/default.conf
