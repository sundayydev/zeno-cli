#!/usr/bin/env node

import { fileURLToPath } from 'url';
import path from 'path';
import dotenv from 'dotenv';
import { Command } from 'commander';
import { registerAddCommand } from '../lib/commands/add.js';
import { registerListCommand } from '../lib/commands/list.js';
import { registerRemoveCommand } from '../lib/commands/remove.js';
import { registerEditCommand } from '../lib/commands/edit.js';
import { registerFindCommand } from '../lib/commands/find.js';
import { brand, header } from '../lib/ui.js';

// Load .env từ thư mục gốc dự án (hoạt động cả khi cài global)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '..', '.env'), quiet: true });

const program = new Command();

program
  .name('zeno')
  .description('Ứng dụng CLI lưu trữ và tìm kiếm website bằng AI')
  .version('1.0.0');

program
  .command('ping')
  .description('Kiểm tra CLI có hoạt động không')
  .action(() => {
    console.log(header('ZENO CLI', '⚡'));
    console.log(brand.success('  ● Pong! Ứng dụng đã sẵn sàng hoạt động.\n'));
  });

// Đăng ký các lệnh
registerAddCommand(program);
registerListCommand(program);
registerRemoveCommand(program);
registerEditCommand(program);
registerFindCommand(program);

program.parse(process.argv);