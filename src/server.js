const Hapi = require('@hapi/hapi');
const routes = require('./routes');

const init = async () => {
  const server = Hapi.server({
    port: 9000, // Kriteria 1: port 9000
    host: '0.0.0.0', // gunakan 0.0.0.0 agar mudah saat deploy EC2 maupun lokal
    routes: {
      cors: {
        origin: ['*'], // opsional, memudahkan pengujian dengan Postman/Browser
      },
    },
  });

  server.route(routes);

  await server.start();
  console.log(`Server berjalan pada ${server.info.uri}`);
};

process.on('unhandledRejection', (err) => {
  console.error(err);
  process.exit(1);
});

init();