const zlib = require('zlib');

const COMPRESSIBLE_CONTENT_TYPE =
  /^(text\/|application\/(json|javascript|xml|ld\+json)|image\/svg\+xml)/i;

/**
 * Zero-dependency gzip compression middleware for JSON and text API responses >= 1 KB.
 */
function gzipCompression(req, res, next) {
  if (req.method === 'HEAD') return next();

  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  if (!/\bgzip\b/i.test(acceptEncoding)) return next();

  const originalSend = res.send.bind(res);

  res.send = (body) => {
    if (res.headersSent || res.getHeader('Content-Encoding')) {
      return originalSend(body);
    }

    const contentType = String(res.getHeader('Content-Type') || '');
    const isTextOrJson =
      COMPRESSIBLE_CONTENT_TYPE.test(contentType) ||
      (typeof body === 'string' && contentType === '');

    if (!isTextOrJson || body == null) {
      return originalSend(body);
    }

    const buffer = Buffer.isBuffer(body) ? body : Buffer.from(String(body), 'utf8');
    if (buffer.length < 1024) {
      return originalSend(body);
    }

    zlib.gzip(buffer, { level: 6 }, (err, compressed) => {
      if (err || compressed.length >= buffer.length) {
        return originalSend(body);
      }

      res.setHeader('Content-Encoding', 'gzip');
      res.setHeader('Vary', 'Accept-Encoding');
      res.removeHeader('Content-Length');
      return originalSend(compressed);
    });

    return res;
  };

  return next();
}

module.exports = gzipCompression;
