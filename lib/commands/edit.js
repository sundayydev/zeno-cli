import chalk from 'chalk';
import { readWebsites, writeWebsites } from '../dataManager.js';
import { createPrompt } from '../prompt.js';
import { brand, header, keyValue, successMsg, errorMsg, separator } from '../ui.js';

export function registerEditCommand(program) {
  program
    .command('edit <id>')
    .description('Chỉnh sửa thông tin website theo ID')
    .action(async (id) => {
      try {
        const websites = readWebsites();
        const targetId = parseInt(id, 10);
        const index = websites.findIndex((w) => w.id === targetId);

        if (index === -1) {
          console.log(header('CHỈNH SỬA WEBSITE', '✏️'));
          console.log(errorMsg(`Không tìm thấy website với ID: ${id}`));
          console.log();
          return;
        }

        const website = websites[index];
        const { ask, close } = createPrompt();

        console.log(header('CHỈNH SỬA WEBSITE', '✏️'));
        console.log(brand.dim('  Nhấn Enter để giữ giá trị cũ\n'));

        const name = await ask(
          brand.accent('  ❯ ') +
            brand.text('Tên ') +
            brand.dim(`[${website.name}]: `)
        );
        const url = await ask(
          brand.accent('  ❯ ') +
            brand.text('URL ') +
            brand.dim(`[${website.url}]: `)
        );
        const category = await ask(
          brand.accent('  ❯ ') +
            brand.text('Danh mục ') +
            brand.dim(`[${website.category}]: `)
        );
        const description = await ask(
          brand.accent('  ❯ ') +
            brand.text('Mô tả ') +
            brand.dim(`[${website.description || 'trống'}]: `)
        );

        close();

        websites[index] = {
          ...website,
          name: name || website.name,
          url: url || website.url,
          category: category || website.category,
          description: description || website.description,
          updatedAt: new Date().toISOString(),
        };

        writeWebsites(websites);

        const updated = websites[index];
        console.log(successMsg('Đã cập nhật thành công!'));
        console.log();
        console.log(keyValue('ID', `#${updated.id}`));
        console.log(keyValue('Tên', updated.name));
        console.log(keyValue('URL', brand.link(updated.url)));
        console.log(keyValue('Danh mục', brand.secondary(updated.category)));
        console.log(keyValue('Mô tả', updated.description || brand.dim('(trống)')));
        console.log(separator());
        console.log();
      } catch (error) {
        console.log(errorMsg(error.message));
        console.log();
      }
    });
}
