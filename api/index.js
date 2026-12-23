'use strict';

module.exports = (req, res) => {
  const url = new URL(req.url, 'http://localhost');

  res.status(200).json({
    receivedUrl: req.url,
    pathname: url.pathname,
    originalPath: url.searchParams.get('__originalPath'),
    query: Object.fromEntries(url.searchParams.entries())
  });
};
