// The County as the inn alone: every table stays open, every other hall is hidden, and the closing is passed over.
// Nothing is removed. INN_ONLY=off brings the whole County back, its closing date with it.
const C = require('./config');

const OPEN = [/^\/inn(\/|$)/, /^\/login$/, /^\/logout$/, /^\/me\/password$/, /^\/live\/v$/, /^\/healthz$/, /^\/audit\.json$/, /^\/favicon\./];

const on = () => C.INN_ONLY;

function middleware(req, res, next) {
  if (!on() || OPEN.some(rx => rx.test(req.path))) return next();
  res.redirect('/inn');
}

function nav(all) {
  return [{ id: 'inn', name: 'The Jerall View Inn', href: '/inn' }]
    .concat(all.filter(h => h.id === 'innledger').map(h => Object.assign({}, h, { group: '' })));
}

module.exports = { on, middleware, nav };
