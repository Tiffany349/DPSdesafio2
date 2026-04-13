// metro.config.js
const { getDefaultConfig } = require('@expo/metro-config');

const config = getDefaultConfig(__dirname);

// Añadimos soporte para archivos .glb
config.resolver.assetExts.push('glb');

module.exports = config;
