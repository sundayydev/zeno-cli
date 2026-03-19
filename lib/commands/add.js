import chalk from 'chalk';
import { readWebsites, writeWebsites, getNextId } from '../dataManager.js';
import { createPrompt } from '../prompt.js';
import { brand, header, keyValue, successMsg, errorMsg, separator } from '../ui.js';

export function registerAddCommand(program) {
  program
    .command('add')
    .description('Thêm một website mới vào danh sách cá nhân')
    .action(async () => {
      const { ask, close } = createPrompt();

      try {
        console.log(header('THÊM WEBSITE MỚI', '✨'));

        const name = await ask(brand.accent('  ❯ ') + brand.text('Tên website: '));
        if (!name) {
          console.log(errorMsg('Tên website không được để trống.'));
          console.log();
          close();
          return;
        }

        const url = await ask(brand.accent('  ❯ ') + brand.text('URL: '));
        if (!url) {
          console.log(errorMsg('URL không được để trống.'));
          console.log();
          close();
          return;
        }

        const category = await ask(
          brand.accent('  ❯ ') + brand.text('Danh mục ') + brand.dim('(dev, design, news...): ')
        );
        const description = await ask(
          brand.accent('  ❯ ') + brand.text('Mô tả ngắn: ')
        );

        close();

        const websites = readWebsites();
        const newWebsite = {
          id: getNextId(websites),
          name,
          url,
          category: category || 'general',
          description: description || '',
          addedAt: new Date().toISOString(),
        };

        websites.push(newWebsite);
        writeWebsites(websites);

        console.log(successMsg('Đã thêm thành công!'));
        console.log();
        console.log(keyValue('ID', `#${newWebsite.id}`));
        console.log(keyValue('Tên', newWebsite.name));
        console.log(keyValue('URL', brand.link(newWebsite.url)));
        console.log(keyValue('Danh mục', brand.secondary(newWebsite.category)));
        console.log(keyValue('Mô tả', newWebsite.description || brand.dim('(trống)')));
        console.log(separator());
        console.log();
      } catch (error) {
        close();
        console.log(errorMsg(error.message));
        console.log();
      }
    });
}
