const path = require('node:path');
const fs = require('fs-extra');
const yaml = require('js-yaml');

const IDE_CONFIGS = {
  'claude-code': {
    id: 'claude-code',
    name: 'Claude Code',
    commandDir: '.claude/commands',
    commandExt: '.md',
    prefix: 'va-',
  },
  cursor: {
    id: 'cursor',
    name: 'Cursor',
    commandDir: '.cursor/rules',
    commandExt: '.mdc',
    prefix: 'va-',
  },
  vscode: {
    id: 'vscode',
    name: 'VS Code (Copilot)',
    commandDir: '.github/copilot-instructions',
    commandExt: '.md',
    prefix: 'va-',
  },
  'augment-code': {
    id: 'augment-code',
    name: 'Augment Code',
    commandDir: '.augment/commands',
    commandExt: '.md',
    prefix: 'va-',
  },
  kiro: {
    id: 'kiro',
    name: 'Kiro',
    commandDir: '.kiro/commands',
    commandExt: '.md',
    prefix: 'va-',
  },
  trae: {
    id: 'trae',
    name: 'Trae',
    commandDir: '.trae/rules',
    commandExt: '.md',
    prefix: 'va-',
  },
};

const AGENTS = [
  { id: 'va-agente-analista', name: 'Maria', title: 'Analista de Negocios', icon: '🔍', command: 'agente-analista' },
  { id: 'va-agente-gp', name: 'Joao', title: 'Gerente de Produto', icon: '📋', command: 'agente-gp' },
  { id: 'va-agente-designer-ux', name: 'Sandra', title: 'Designer UX', icon: '🎨', command: 'agente-designer-ux' },
  { id: 'va-agente-arquiteto', name: 'Vicente', title: 'Arquiteto de Sistemas', icon: '🏗️', command: 'agente-arquiteto' },
  { id: 'va-agente-sm', name: 'Roberto', title: 'Scrum Master', icon: '📊', command: 'agente-sm' },
  { id: 'va-agente-dev', name: 'Amanda', title: 'Engenheira de Software', icon: '💻', command: 'agente-dev' },
  { id: 'va-agente-dev-rapido', name: 'Bruno', title: 'Dev Full-Stack de Elite', icon: '⚡', command: 'agente-dev-rapido' },
  { id: 'va-agente-qa', name: 'Queiroz', title: 'Engenheiro de QA', icon: '🧪', command: 'agente-qa' },
  { id: 'va-agente-redator-tecnico', name: 'Patricia', title: 'Redatora Tecnica', icon: '📝', command: 'agente-redator-tecnico' },
];

const MANIFEST_FILE = '_va/_config/installed-files.json';

function validateIdeIds(ideIds) {
  const valid = [];
  const invalid = [];
  for (const id of ideIds) {
    if (IDE_CONFIGS[id]) {
      valid.push(id);
    } else {
      invalid.push(id);
    }
  }
  return { valid, invalid };
}

async function discoverSkills(packageRoot) {
  const coreDir = path.join(packageRoot, 'src', 'core-skills');
  const vamDir = path.join(packageRoot, 'src', 'vam-skills');

  let coreSkills = [];
  if (await fs.pathExists(coreDir)) {
    const entries = await fs.readdir(coreDir, { withFileTypes: true });
    coreSkills = entries
      .filter((e) => e.isDirectory())
      .map((e) => e.name)
      .sort();
  }

  const vamSkills = {};
  if (await fs.pathExists(vamDir)) {
    const phases = await fs.readdir(vamDir, { withFileTypes: true });
    for (const phase of phases.filter((p) => p.isDirectory())) {
      const phaseDir = path.join(vamDir, phase.name);
      const entries = await fs.readdir(phaseDir, { withFileTypes: true });
      const skills = entries
        .filter((e) => e.isDirectory())
        .map((e) => e.name)
        .sort();
      if (skills.length > 0) {
        vamSkills[phase.name] = skills;
      }
    }
  }

  return { coreSkills, vamSkills };
}

class Installer {
  constructor() {
    this.packageRoot = path.resolve(__dirname, '..', '..', '..');
  }

  async install(config) {
    const { targetDir, ides, userName, language, outputFolder } = config;
    const vaDir = path.join(targetDir, '_va');

    const { valid, invalid } = validateIdeIds(ides);
    if (invalid.length > 0) {
      const validIds = Object.keys(IDE_CONFIGS).join(', ');
      throw new Error(
        `IDE(s) desconhecido(s): ${invalid.join(', ')}. Opcoes validas: ${validIds}`
      );
    }

    await this._copySkills(vaDir);
    await this._createConfigs(vaDir, { userName, language, outputFolder });
    await this._copyManifesto(vaDir);
    await this._createOutputDirs(targetDir, outputFolder);

    const installedFiles = [];
    for (const ideId of valid) {
      const files = await this._configureIde(targetDir, vaDir, ideId);
      installedFiles.push(...files);
    }

    await this._writeManifest(targetDir, installedFiles, valid);

    const { coreSkills, vamSkills } = await discoverSkills(this.packageRoot);

    return {
      success: true,
      targetDir,
      vaDir,
      ides: valid,
      agentCount: AGENTS.length,
      coreSkillCount: coreSkills.length,
      vamSkillCount: Object.values(vamSkills).flat().length,
    };
  }

  async _writeManifest(targetDir, installedFiles, ides) {
    const manifestPath = path.join(targetDir, MANIFEST_FILE);
    const manifest = {
      version: '1.0.0',
      installedAt: new Date().toISOString(),
      ides,
      files: installedFiles,
    };
    await fs.ensureDir(path.dirname(manifestPath));
    await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2));
  }

  async _readManifest(targetDir) {
    const manifestPath = path.join(targetDir, MANIFEST_FILE);
    if (await fs.pathExists(manifestPath)) {
      try {
        const raw = await fs.readFile(manifestPath, 'utf8');
        return JSON.parse(raw);
      } catch {
        return null;
      }
    }
    return null;
  }

  async _copySkills(vaDir) {
    const coreSource = path.join(this.packageRoot, 'src', 'core-skills');
    const coreDest = path.join(vaDir, 'core');
    await fs.copy(coreSource, coreDest, { overwrite: true });

    const vamSource = path.join(this.packageRoot, 'src', 'vam-skills');
    const vamDest = path.join(vaDir, 'vam');
    await fs.copy(vamSource, vamDest, { overwrite: true });
  }

  async _createConfigs(vaDir, { userName, language, outputFolder }) {
    const configDir = path.join(vaDir, '_config');
    await fs.ensureDir(configDir);

    const coreConfig = {
      user_name: userName,
      communication_language: language,
      document_output_language: language,
      output_folder: outputFolder,
    };
    await fs.writeFile(
      path.join(vaDir, 'core', 'config.yaml'),
      yaml.dump(coreConfig, { lineWidth: -1 })
    );

    const vamConfig = {
      project_name: path.basename(path.resolve(vaDir, '..')),
      user_name: userName,
      communication_language: language,
      document_output_language: language,
      user_skill_level: 'intermediario',
      output_folder: outputFolder,
      planning_artifacts: `${outputFolder}/artefatos-planejamento`,
      implementation_artifacts: `${outputFolder}/artefatos-implementacao`,
      project_knowledge: 'docs',
    };
    await fs.writeFile(
      path.join(vaDir, 'vam', 'config.yaml'),
      yaml.dump(vamConfig, { lineWidth: -1 })
    );
  }

  async _copyManifesto(vaDir) {
    const source = path.join(this.packageRoot, 'templates', 'manifesto-agentes.csv');
    const dest = path.join(vaDir, '_config', 'manifesto-agentes.csv');
    if (await fs.pathExists(source)) {
      await fs.copy(source, dest, { overwrite: true });
    }
  }

  async _createOutputDirs(targetDir, outputFolder) {
    const outputDir = path.join(targetDir, outputFolder);
    await fs.ensureDir(path.join(outputDir, 'artefatos-planejamento'));
    await fs.ensureDir(path.join(outputDir, 'artefatos-implementacao'));
  }

  async _configureIde(targetDir, vaDir, ideId) {
    const ideConfig = IDE_CONFIGS[ideId];
    if (!ideConfig) return [];

    const commandDir = path.join(targetDir, ideConfig.commandDir);
    await fs.ensureDir(commandDir);

    const createdFiles = [];

    for (const agent of AGENTS) {
      const content = this._generateAgentStub(agent, ideConfig, vaDir, targetDir);
      const fileName = `${ideConfig.prefix}${agent.command}${ideConfig.commandExt}`;
      const filePath = path.join(ideConfig.commandDir, fileName);
      await fs.writeFile(path.join(targetDir, filePath), content);
      createdFiles.push(filePath);
    }

    const helpFileName = `${ideConfig.prefix}ajuda${ideConfig.commandExt}`;
    const helpPath = path.join(ideConfig.commandDir, helpFileName);
    const helpContent = this._generateHelpStub(ideConfig, vaDir, targetDir);
    await fs.writeFile(path.join(targetDir, helpPath), helpContent);
    createdFiles.push(helpPath);

    const devRapidoFileName = `${ideConfig.prefix}dev-rapido${ideConfig.commandExt}`;
    const devRapidoPath = path.join(ideConfig.commandDir, devRapidoFileName);
    const devRapidoContent = this._generateWorkflowStub(
      'dev-rapido',
      'Desenvolvimento Rapido',
      'va-dev-rapido',
      '_va/vam/4-implementacao/va-dev-rapido',
      ideConfig,
      targetDir
    );
    await fs.writeFile(path.join(targetDir, devRapidoPath), devRapidoContent);
    createdFiles.push(devRapidoPath);

    const festaFileName = `${ideConfig.prefix}modo-festa${ideConfig.commandExt}`;
    const festaPath = path.join(ideConfig.commandDir, festaFileName);
    const festaContent = this._generateWorkflowStub(
      'modo-festa',
      'Modo Festa (Multi-Agente)',
      'va-modo-festa',
      '_va/core/va-modo-festa',
      ideConfig,
      targetDir
    );
    await fs.writeFile(path.join(targetDir, festaPath), festaContent);
    createdFiles.push(festaPath);

    return createdFiles;
  }

  _generateAgentStub(agent, ideConfig, vaDir, targetDir) {
    const relPath = this._resolveAgentSkillPath(agent.id);

    if (ideConfig.id === 'cursor') {
      return [
        '---',
        `description: "${agent.icon} ${agent.name} - ${agent.title}"`,
        'globs: []',
        'alwaysApply: false',
        '---',
        '',
        `Ative o agente ${agent.name} (${agent.title}).`,
        `Leia e siga as instrucoes em \`${relPath}/SKILL.md\`.`,
        '',
      ].join('\n');
    }

    return [
      `# ${agent.icon} ${agent.name} - ${agent.title}`,
      '',
      `Ative o agente ${agent.name} (${agent.title}).`,
      `Leia e siga as instrucoes em \`${relPath}/SKILL.md\`.`,
      '',
    ].join('\n');
  }

  _generateHelpStub(ideConfig, vaDir, targetDir) {
    if (ideConfig.id === 'cursor') {
      return [
        '---',
        'description: "❓ VA Ajuda - Sistema de ajuda do Volcano Agents"',
        'globs: []',
        'alwaysApply: false',
        '---',
        '',
        'Ative o sistema de ajuda VA.',
        'Leia e siga as instrucoes em `_va/core/va-ajuda/SKILL.md`.',
        '',
      ].join('\n');
    }

    return [
      '# ❓ VA Ajuda',
      '',
      'Ative o sistema de ajuda VA.',
      'Leia e siga as instrucoes em `_va/core/va-ajuda/SKILL.md`.',
      '',
    ].join('\n');
  }

  _generateWorkflowStub(command, title, skillName, skillPath, ideConfig) {
    if (ideConfig.id === 'cursor') {
      return [
        '---',
        `description: "🚀 ${title}"`,
        'globs: []',
        'alwaysApply: false',
        '---',
        '',
        `Ative o workflow ${title}.`,
        `Leia e siga as instrucoes em \`${skillPath}/SKILL.md\`.`,
        '',
      ].join('\n');
    }

    return [
      `# 🚀 ${title}`,
      '',
      `Ative o workflow ${title}.`,
      `Leia e siga as instrucoes em \`${skillPath}/SKILL.md\`.`,
      '',
    ].join('\n');
  }

  _resolveAgentSkillPath(agentId) {
    const phaseMap = {
      '1-analise': ['va-agente-analista', 'va-agente-redator-tecnico'],
      '2-planejamento': ['va-agente-gp', 'va-agente-designer-ux'],
      '3-solucao': ['va-agente-arquiteto'],
      '4-implementacao': ['va-agente-sm', 'va-agente-dev', 'va-agente-dev-rapido', 'va-agente-qa'],
    };
    for (const [phase, agents] of Object.entries(phaseMap)) {
      if (agents.includes(agentId)) {
        return `_va/vam/${phase}/${agentId}`;
      }
    }
    return `_va/core/${agentId}`;
  }

  async uninstall(targetDir) {
    const vaDir = path.join(targetDir, '_va');
    const removed = [];

    const manifest = await this._readManifest(targetDir);

    if (manifest && manifest.files) {
      for (const filePath of manifest.files) {
        const fullPath = path.join(targetDir, filePath);
        if (await fs.pathExists(fullPath)) {
          await fs.remove(fullPath);
          removed.push(filePath);
        }
      }
    } else {
      for (const [ideId, ideConfig] of Object.entries(IDE_CONFIGS)) {
        const commandDir = path.join(targetDir, ideConfig.commandDir);
        if (await fs.pathExists(commandDir)) {
          const expectedFiles = this._getExpectedIdeFiles(ideConfig);
          for (const file of expectedFiles) {
            const fullPath = path.join(commandDir, file);
            if (await fs.pathExists(fullPath)) {
              await fs.remove(fullPath);
              removed.push(`${ideConfig.commandDir}/${file}`);
            }
          }
        }
      }
    }

    if (await fs.pathExists(vaDir)) {
      await fs.remove(vaDir);
      removed.push('_va/');
    }

    return { removed };
  }

  _getExpectedIdeFiles(ideConfig) {
    const files = [];
    for (const agent of AGENTS) {
      files.push(`${ideConfig.prefix}${agent.command}${ideConfig.commandExt}`);
    }
    files.push(`${ideConfig.prefix}ajuda${ideConfig.commandExt}`);
    files.push(`${ideConfig.prefix}dev-rapido${ideConfig.commandExt}`);
    files.push(`${ideConfig.prefix}modo-festa${ideConfig.commandExt}`);
    return files;
  }

  async getStatus(targetDir) {
    const vaDir = path.join(targetDir, '_va');
    const installed = await fs.pathExists(vaDir);

    if (!installed) {
      return { installed: false };
    }

    const hasCore = await fs.pathExists(path.join(vaDir, 'core'));
    const hasVam = await fs.pathExists(path.join(vaDir, 'vam'));
    const hasConfig = await fs.pathExists(path.join(vaDir, 'core', 'config.yaml'));
    const hasManifesto = await fs.pathExists(path.join(vaDir, '_config', 'manifesto-agentes.csv'));

    const configuredIdes = [];
    const manifest = await this._readManifest(targetDir);

    if (manifest && manifest.ides) {
      for (const ideId of manifest.ides) {
        const ideConfig = IDE_CONFIGS[ideId];
        if (!ideConfig) continue;
        const commandDir = path.join(targetDir, ideConfig.commandDir);
        if (await fs.pathExists(commandDir)) {
          const expectedFiles = this._getExpectedIdeFiles(ideConfig);
          let count = 0;
          for (const f of expectedFiles) {
            if (await fs.pathExists(path.join(commandDir, f))) count++;
          }
          if (count > 0) {
            configuredIdes.push({ id: ideId, name: ideConfig.name, commands: count });
          }
        }
      }
    } else {
      for (const [ideId, ideConfig] of Object.entries(IDE_CONFIGS)) {
        const commandDir = path.join(targetDir, ideConfig.commandDir);
        if (await fs.pathExists(commandDir)) {
          const expectedFiles = this._getExpectedIdeFiles(ideConfig);
          let count = 0;
          for (const f of expectedFiles) {
            if (await fs.pathExists(path.join(commandDir, f))) count++;
          }
          if (count > 0) {
            configuredIdes.push({ id: ideId, name: ideConfig.name, commands: count });
          }
        }
      }
    }

    let config = null;
    if (hasConfig) {
      try {
        const raw = await fs.readFile(path.join(vaDir, 'core', 'config.yaml'), 'utf8');
        config = yaml.load(raw);
      } catch {}
    }

    return {
      installed: true,
      hasCore,
      hasVam,
      hasConfig,
      hasManifesto,
      configuredIdes,
      config,
    };
  }
}

module.exports = { Installer, IDE_CONFIGS, AGENTS, validateIdeIds, discoverSkills };
