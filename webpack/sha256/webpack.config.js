let fs = require('fs');
let path = require('path');
const {
  NODE_ENV = 'production',
} = process.env;

var nodeModules = {};
fs.readdirSync('../../node_modules')
  .filter(function (x) {
    return ['.bin'].indexOf(x) === -1;
  })
  .forEach(function (mod) {
    nodeModules[mod] = 'commonjs ' + mod;
  });
nodeModules = {
  //ws: 'commonjs ws',
}

module.exports = {
  entry: './sign.js',
  mode: NODE_ENV,
  target: 'node',
  output: {
    path: path.resolve(__dirname, 'build'),
    filename: 'sign.js'
  },
  externals: nodeModules,
}