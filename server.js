const path = require('path');
const express = require('express');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.use(
  express.static(__dirname, {
    dotfiles: 'ignore',
    extensions: ['html'],
    etag: true,
    lastModified: true,
    setHeaders: (res, filePath) => {
      if (/\.(?:html|css|js)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'no-cache');
      } else if (/\.(?:jpe?g|png|webp|gif|svg|ico|pdf)$/i.test(filePath)) {
        res.setHeader(
          'Cache-Control',
          'public, max-age=604800, stale-while-revalidate=86400'
        );
      }
    },
  })
);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`LOKALE static server running at http://${HOST}:${PORT}`);
});
