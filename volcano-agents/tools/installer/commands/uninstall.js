const path = require('node:path');
const readline = require('node:readline');
const chalk = require('chalk');
const { Installer } = require('../core/installer');

const installer = new Installer();

module.exports = {
  command: 'uninstall',
  description: 'Remover VA do projeto',
  options: [
    ['--directory <dir>', 'Diretorio do projeto (padrao: diretorio atual)'],
    ['-y, --yes', 'Confirmar remocao sem perguntar'],
  ],
  action: async (options) => {
    const targetDir = path.resolve(options.directory || process.cwd());

    const status = await installer.getStatus(targetDir);
    if (!status.installed) {
      console.log(chalk.yellow('⚠️  VA nao esta instalado neste diretorio.'));
      return;
    }

    if (!options.yes) {
      const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
      });

      const answer = await new Promise((resolve) => {
        rl.question(
          chalk.yellow('⚠️  Tem certeza que deseja remover o VA? (s/N): '),
          resolve
        );
      });
      rl.close();

      if (answer.trim().toLowerCase() !== 's' && answer.trim().toLowerCase() !== 'sim') {
        console.log(chalk.gray('Remocao cancelada.'));
        return;
      }
    }

    console.log(chalk.white('⏳ Removendo VA...'));
    const result = await installer.uninstall(targetDir);

    console.log(chalk.green('✅ VA removido com sucesso!'));
    if (result.removed.length > 0) {
      console.log(chalk.gray('Itens removidos:'));
      for (const item of result.removed) {
        console.log(chalk.gray(`  - ${item}`));
      }
    }

    console.log('');
    console.log(
      chalk.gray(`Nota: A pasta _va-output/ nao foi removida para preservar seus artefatos.`)
    );
  },
};
