'use strict';

const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('etiqoraDesktop', {
  isElectron: true,
  platform: process.platform,
  version: '1.0.0'
});
