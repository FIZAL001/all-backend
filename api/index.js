'use strict';

module.exports = (req, res) => {
  res.status(200).json({
    diagnostic: true,
    url: req.url,
    method: req.method
  });
};
