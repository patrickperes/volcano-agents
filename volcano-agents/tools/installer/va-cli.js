#!/usr/bin/env node

const { program } = require('commander');
const path = require('node:path');
const fs = require('node:fs');

const packageJson = require('../../package.json');

const installCmd = require('./commands/install');
const uninstallCmd = require('./commands/uninstall');
const statusCmd = require('./commands/status');
const listCmd = require('./commands/list');

program
  .version(packageJson.version)
  .description('VA (Volcano Agents) - Framework de Desenvolvimento Agil com IA');

const install = program.command('install').description('Instalar VA no seu projeto');
for (const opt of installCmd.options || []) {
  install.option(...opt);
}
install.action(installCmd.action);

const uninstall = program.command('uninstall').description('Remover VA do seu projeto');
for (const opt of uninstallCmd.options || []) {
  uninstall.option(...opt);
}
uninstall.action(uninstallCmd.action);

const status = program.command('status').description('Verificar status da instalacao VA');
for (const opt of statusCmd.options || []) {
  status.option(...opt);
}
status.action(statusCmd.action);

const list = program.command('list').description('Listar agentes e skills disponiveis');
for (const opt of listCmd.options || []) {
  list.option(...opt);
}
list.action(listCmd.action);

program.parse(process.argv);

if (process.argv.slice(2).length === 0) {
  program.outputHelp();
}
