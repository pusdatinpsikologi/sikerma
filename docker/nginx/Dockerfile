FROM nginx:alpine

# Copy Laravel app (including public/build) from PHP image
COPY --from=laravel-app /var/www/sikerma /var/www/sikerma

COPY docker/nginx/default.conf /etc/nginx/conf.d/default.conf

RUN chown -R nginx:nginx /var/www/sikerma \
 && chmod -R 755 /var/www/sikerma
