const path = require('node:path');
const readline = require('node:readline');
const chalk = require('chalk');
const { Installer, IDE_CONFIGS, AGENTS, validateIdeIds } = require('../core/installer');

const installer = new Installer();

function createRl() {
  return readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
}

function ask(rl, question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer.trim());
    });
  });
}

function askChoice(rl, question, options) {
  return new Promise(async (resolve) => {
    console.log(question);
    options.forEach((opt, i) => {
      console.log(`  ${chalk.cyan(i + 1)}) ${opt.label}`);
    });
    const answer = await ask(rl, chalk.gray('\n> '));
    const idx = parseInt(answer, 10) - 1;
    if (idx >= 0 && idx < options.length) {
      resolve(options[idx].value);
    } else {
      resolve(options[0].value);
    }
  });
}

function askMultiChoice(rl, question, options) {
  return new Promise(async (resolve) => {
    console.log(question);
    options.forEach((opt, i) => {
      console.log(`  ${chalk.cyan(i + 1)}) ${opt.label}`);
    });
    console.log(chalk.gray('\n  Separe com virgulas (ex: 1,3,5) ou "todos" para selecionar todos'));
    const answer = await ask(rl, chalk.gray('\n> '));

    if (answer.toLowerCase() === 'todos' || answer.toLowerCase() === 'all') {
      resolve(options.map((o) => o.value));
      return;
    }

    const indices = answer
      .split(',')
      .map((s) => parseInt(s.trim(), 10) - 1)
      .filter((i) => i >= 0 && i < options.length);

    if (indices.length === 0) {
      resolve([options[0].value]);
    } else {
      resolve(indices.map((i) => options[i].value));
    }
  });
}

module.exports = {
  command: 'install',
  description: 'Instalar VA no seu projeto',
  options: [
    ['--directory <dir>', 'Diretorio de instalacao (padrao: diretorio atual)'],
    ['--tools <tools>', 'IDEs separados por virgula (ex: "claude-code,cursor")'],
    ['--user-name <name>', 'Nome para os agentes usarem'],
    ['--language <lang>', 'Idioma de comunicacao (padrao: Portugues)'],
    ['--output-folder <folder>', 'Pasta de saida (padrao: _va-output)'],
    ['-y, --yes', 'Aceitar todos os padroes, pular perguntas'],
    ['--full', 'Instalacao completa sem perguntas'],
  ],
  action: async (options) => {
    const rl = createRl();

    try {
      console.log('');
      console.log(chalk.bold.red('  🌋 Volcano Agents (VA)'));
      console.log(chalk.gray('  Framework de Desenvolvimento Agil com IA'));
      console.log(chalk.gray('  ─────────────────────────────────────────'));
      console.log('');

      const skipPrompts = options.yes || options.full;

      let targetDir = options.directory || process.cwd();
      if (!skipPrompts && !options.directory) {
        const answer = await ask(
          rl,
          chalk.white('📁 Diretorio de instalacao') +
            chalk.gray(` (Enter para "${path.basename(process.cwd())}"): `)
        );
        if (answer) {
          targetDir = path.resolve(answer);
        }
      }
      targetDir = path.resolve(targetDir);
      console.log(chalk.gray(`   → ${targetDir}`));
      console.log('');

      let ides = [];
      if (options.tools) {
        ides = options.tools.split(',').map((s) => s.trim());
        const { valid, invalid } = validateIdeIds(ides);
        if (invalid.length > 0) {
          const validIds = Object.keys(IDE_CONFIGS).join(', ');
          console.error(
            chalk.red(`\n❌ IDE(s) desconhecido(s): ${invalid.join(', ')}`)
          );
          console.error(chalk.gray(`   Opcoes validas: ${validIds}`));
          rl.close();
          process.exit(1);
        }
        ides = valid;
      } else if (skipPrompts) {
        ides = ['claude-code'];
      } else {
        const ideOptions = Object.values(IDE_CONFIGS).map((ide) => ({
          label: ide.name,
          value: ide.id,
        }));
        ides = await askMultiChoice(
          rl,
          chalk.white('🤖 Quais IDEs voce usa?'),
          ideOptions
        );
      }
      console.log(
        chalk.gray(`   → IDEs: ${ides.map((id) => IDE_CONFIGS[id]?.name || id).join(', ')}`)
      );
      console.log('');

      let userName = options.userName || '';
      if (!userName && !skipPrompts) {
        userName = await ask(
          rl,
          chalk.white('👤 Como os agentes devem chamar voce?') + chalk.gray(' (Enter para "Usuario"): ')
        );
      }
      userName = userName || 'Usuario';
      console.log(chalk.gray(`   → Nome: ${userName}`));
      console.log('');

      const language = options.language || 'Portugues';
      const outputFolder = options.outputFolder || '_va-output';

      const existingStatus = await installer.getStatus(targetDir);
      if (existingStatus.installed && !skipPrompts) {
        const answer = await ask(
          rl,
          chalk.yellow('⚠️  VA ja esta instalado neste diretorio. Sobrescrever? (s/N): ')
        );
        if (answer.toLowerCase() !== 's' && answer.toLowerCase() !== 'sim') {
          console.log(chalk.gray('Instalacao cancelada.'));
          rl.close();
          return;
        }
      }

      console.log('');
      console.log(chalk.white('⏳ Instalando...'));
      console.log('');

      const result = await installer.install({
        targetDir,
        ides,
        userName,
        language,
        outputFolder,
      });

      console.log(chalk.green.bold('✅ VA instalado com sucesso!'));
      console.log('');
      console.log(chalk.white('📊 Resumo:'));
      console.log(`   ${chalk.cyan('Agentes:')} ${result.agentCount} personas`);
      console.log(`   ${chalk.cyan('Skills Core:')} ${result.coreSkillCount} skills`);
      console.log(`   ${chalk.cyan('Skills VAM:')} ${result.vamSkillCount} workflows`);
      console.log(
        `   ${chalk.cyan('IDEs:')} ${ides.map((id) => IDE_CONFIGS[id]?.name || id).join(', ')}`
      );
      console.log('');
      console.log(chalk.white('📁 Estrutura criada:'));
      console.log(chalk.gray(`   ${targetDir}/`));
      console.log(chalk.gray('   ├── _va/'));
      console.log(chalk.gray('   │   ├── core/          # Skills centrais'));
      console.log(chalk.gray('   │   ├── vam/           # Workflows por fase'));
      console.log(chalk.gray('   │   └── _config/       # Manifesto e configs'));
      console.log(chalk.gray(`   └── ${outputFolder}/`));
      console.log(chalk.gray('       ├── artefatos-planejamento/'));
      console.log(chalk.gray('       └── artefatos-implementacao/'));
      console.log('');
      console.log(chalk.white('🚀 Proximo passo:'));
      console.log(
        chalk.gray('   Abra seu IDE e digite: ') + chalk.cyan('//VA-ajuda')
      );
      console.log('');
      console.log(chalk.white('📖 Agentes disponiveis:'));
      for (const agent of AGENTS) {
        console.log(`   ${agent.icon} ${chalk.bold(agent.name)} - ${agent.title}`);
      }
      console.log('');
    } catch (error) {
      console.error(chalk.red(`\n❌ Erro na instalacao: ${error.message}`));
      if (process.env.DEBUG) {
        console.error(error.stack);
      }
      process.exit(1);
    } finally {
      rl.close();
    }
  },
};
