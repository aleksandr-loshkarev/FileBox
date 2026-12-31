export default {
  info: () => import('./info.js'),
  help: () => import('./help.js'),
  watch: () => import('./watch.js'),
  encode: () => import('./encode.js'),
  decode: () => import('./decode.js'),
  size: () => import('./size.js'),
  stat: () => import('./stat.js'),
  detect: () => import('./detect.js'),
};
