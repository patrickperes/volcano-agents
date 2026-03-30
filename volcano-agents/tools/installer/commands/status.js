const path = require('node:path');
const chalk = require('chalk');
const { Installer, AGENTS } = require('../core/installer');

const installer = new Installer();

module.exports = {
  command: 'status',
  description: 'Verificar status da instalacao VA',
  options: [
    ['--directory <dir>', 'Diretorio do projeto (padrao: diretorio atual)'],
  ],
  action: async (options) => {
    const targetDir = path.resolve(options.directory || process.cwd());
    const status = await installer.getStatus(targetDir);

    console.log('');
    console.log(chalk.bold.red('  🌋 Volcano Agents - Status'));
    console.log(chalk.gray('  ─────────────────────────────'));
    console.log('');

    if (!status.installed) {
      console.log(chalk.yellow('  ⚠️  VA nao esta instalado neste diretorio.'));
      console.log('');
      console.log(chalk.gray('  Para instalar, execute:'));
      console.log(chalk.cyan('  npx volcano-agents install'));
      console.log('');
      return;
    }

    console.log(chalk.green('  ✅ VA esta instalado'));
    console.log('');

    const check = (label, value) => {
      const icon = value ? chalk.green('✓') : chalk.red('✗');
      console.log(`  ${icon} ${label}`);
    };

    check('Skills Core', status.hasCore);
    check('Skills VAM (workflows)', status.hasVam);
    check('Configuracao (config.yaml)', status.hasConfig);
    check('Manifesto de Agentes', status.hasManifesto);
    console.log('');

    if (status.configuredIdes.length > 0) {
      console.log(chalk.white('  🤖 IDEs configurados:'));
      for (const ide of status.configuredIdes) {
        console.log(`     ${chalk.cyan(ide.name)} - ${ide.commands} comandos`);
      }
    } else {
      console.log(chalk.yellow('  ⚠️  Nenhum IDE configurado'));
    }
    console.log('');

    if (status.config) {
      console.log(chalk.white('  ⚙️  Configuracao:'));
      console.log(`     Usuario: ${chalk.cyan(status.config.user_name || 'N/A')}`);
      console.log(`     Idioma: ${chalk.cyan(status.config.communication_language || 'N/A')}`);
    }
    console.log('');
  },
};
