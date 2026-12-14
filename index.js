const meta = require('./meta.json');

const esc = {
  ...require('./esc-1956-1969.json'),
  ...require('./esc-1970s.json'),
  ...require('./esc-1980s.json'),
  ...require('./esc-1990s.json'),
  ...require('./esc-2000s.json'),
  ...require('./esc-2010s.json'),
  ...require('./esc-2020s.json'),
};

const jesc = require('./jesc.json');
const esca = require('./esca.json');
const albm = require('./albm.json');

module.exports = {
  hosts: meta.hosts,
  status: meta.status,
  esc,
  jesc,
  esca,
  albm,
};