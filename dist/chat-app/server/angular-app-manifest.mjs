
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 2191, hash: 'e0de5eb417b1d66e81d3678d09c983a04fd7e152876eef3f867488fab5741421', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1004, hash: '487d390da9f2223d99bee99eda04250b01678e8cfc4b09af94d35969c5537624', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 9821, hash: 'c86114230f7dbab1058ab9f983c44a6751786f7413cd39b96e5be79f3d1bbcf7', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-HBZF76JH.css': {size: 8144, hash: '2AThjTEJJ/c', text: () => import('./assets-chunks/styles-HBZF76JH_css.mjs').then(m => m.default)}
  },
};
