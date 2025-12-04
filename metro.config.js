// metro.config.js — otimizado para Termux / Android (sem watchers)
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// 🔵 DESATIVA watchFolders (evita ENOSPC)
config.watchFolders = [];

// 🔵 DESATIVA watchers de arquivos
config.server = {
  ...config.server,
  enableVisualizer: false,
  port: 8081,
};

// 🔵 Usa polling em vez de watchers
config.watcher = {
  usePolling: true,
  interval: 200,
};

module.exports = config;
