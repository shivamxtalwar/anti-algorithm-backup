#!/usr/bin/env node

import { program } from 'commander';
import { generateBackupPage } from '../src/index.js';
import chalk from 'chalk';

program
  .name('anti-algorithm-backup')
  .description('Mock authenticate with social media, pull follower count, and generate an incentivized email-capture landing page HTML.')
  .argument('<username>', 'Your TikTok/IG username')
  .argument('<platform>', 'Platform (tiktok or ig)')
  .action(async (username, platform) => {
    try {
      await generateBackupPage(username, platform);
    } catch (err) {
      console.error(chalk.red(`Error: ${err.message}`));
      process.exit(1);
    }
  });

program.parse();
