const app = require('./app');
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
  🚀 Resume Guide Backend is LIVE!
  📡 Listening on port ${PORT}
  🛠  Process ID: ${process.pid}
  ------------------------------
  `);
});
