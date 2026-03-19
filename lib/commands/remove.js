import chalk from 'chalk';
import { readWebsites, writeWebsites } from '../dataManager.js';
import { createPrompt } from '../prompt.js';
import { brand, header, keyValue, successMsg, errorMsg, warningMsg } from '../ui.js';

export function registerRemoveCommand(program) {
  program
    .command('remove <id>')
    .description('Xóa một website khỏi danh sách theo ID')
    .action(async (id) => {
      try {
        const websites = readWebsites();
        const targetId = parseInt(id, 10);
        const index = websites.findIndex((w) => w.id === targetId);

        if (index === -1) {
          console.log(header('XÓA WEBSITE', '🗑️'));
          console.log(errorMsg(`Không tìm thấy website với ID: ${id}`));
          console.log();
          return;
        }

        const website = websites[index];

        console.log(header('XÓA WEBSITE', '🗑️'));
        console.log(warningMsg('Bạn sắp xóa website sau:'));
        console.log();
        console.log(keyValue('Tên', brand.primary.bold(website.name)));
        console.log(keyValue('URL', brand.link(website.url)));
        console.log();

        const { ask, close } = createPrompt();
        const confirm = await ask(
          brand.warning('  ❯ ') + brand.text('Xác nhận xóa? ') + brand.dim('(y/N): ')
        );
        close();

        if (confirm.toLowerCase() !== 'y') {
          console.log(brand.muted('\n  Đã hủy thao tác.\n'));
          return;
        }

        websites.splice(index, 1);
        writeWebsites(websites);

        console.log(successMsg(`Đã xóa "${website.name}" thành công.`));
        console.log();
      } catch (error) {
        console.log(errorMsg(error.message));
        console.log();
      }
    });
}
