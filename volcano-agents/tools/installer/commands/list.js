const path = require('node:path');
const chalk = require('chalk');
const { AGENTS, discoverSkills } = require('../core/installer');

const packageRoot = path.resolve(__dirname, '..', '..', '..');

module.exports = {
  command: 'list',
  description: 'Listar agentes e skills disponiveis',
  options: [
    ['--agents', 'Listar apenas agentes'],
    ['--skills', 'Listar apenas skills'],
  ],
  action: async (options) => {
    const showAll = !options.agents && !options.skills;

    console.log('');
    console.log(chalk.bold.red('  🌋 Volcano Agents'));
    console.log(chalk.gray('  ─────────────────────'));
    console.log('');

    if (showAll || options.agents) {
      console.log(chalk.white.bold('  👥 Agentes:'));
      console.log('');
      for (const agent of AGENTS) {
        console.log(
          `  ${agent.icon} ${chalk.bold(agent.name.padEnd(10))} ${chalk.gray(agent.title)}`
        );
        console.log(chalk.gray(`     Comando: //VA-${agent.command}`));
      }
      console.log('');
    }

    if (showAll || options.skills) {
      const { coreSkills, vamSkills } = await discoverSkills(packageRoot);

      console.log(chalk.white.bold('  🔧 Skills Core:'));
      for (const skill of coreSkills) {
        console.log(`     ${chalk.cyan(skill)}`);
      }
      console.log('');

      const phaseNames = {
        '1-analise': '🔍 Fase 1 - Analise',
        '2-planejamento': '📋 Fase 2 - Planejamento',
        '3-solucao': '🏗️ Fase 3 - Solucao',
        '4-implementacao': '💻 Fase 4 - Implementacao',
      };

      console.log(chalk.white.bold('  📂 Skills VAM (por fase):'));
      console.log('');
      for (const [phase, skills] of Object.entries(vamSkills)) {
        console.log(`  ${chalk.bold(phaseNames[phase] || phase)}`);
        for (const skill of skills) {
          console.log(`     ${chalk.cyan(skill)}`);
        }
        console.log('');
      }
    }
  },
};
