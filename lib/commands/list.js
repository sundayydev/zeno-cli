import chalk from 'chalk';
import { readWebsites } from '../dataManager.js';
import {
  brand,
  header,
  sectionTitle,
  emptyState,
  separator,
} from '../ui.js';

export function registerListCommand(program) {
  program
    .command('list')
    .description('Xem danh sách tất cả website đã lưu')
    .option('-c, --category <category>', 'Lọc theo danh mục')
    .action((options) => {
      try {
        let websites = readWebsites();

        if (websites.length === 0) {
          console.log(header('DANH SÁCH WEBSITE', '📋'));
          console.log(
            emptyState(
              'Chưa có website nào.',
              'Dùng ' + brand.primary('zeno add') + ' để thêm website đầu tiên.'
            )
          );
          console.log();
          return;
        }

        if (options.category) {
          websites = websites.filter(
            (w) => w.category.toLowerCase() === options.category.toLowerCase()
          );
          if (websites.length === 0) {
            console.log(header('DANH SÁCH WEBSITE', '📋'));
            console.log(
              emptyState(
                `Không tìm thấy website trong danh mục "${options.category}".`
              )
            );
            console.log();
            return;
          }
        }

        const title = options.category
          ? `DANH MỤC: ${options.category.toUpperCase()}`
          : 'DANH SÁCH WEBSITE';

        console.log(header(title, '📋'));

        websites.forEach((w, i) => {
          const idBadge = brand.dim(`#${w.id}`);
          const name = brand.primary.bold(w.name);
          const cat = brand.secondary(`⌂ ${w.category}`);

          console.log(`\n  ${idBadge}  ${name}  ${cat}`);
          console.log(`     ${brand.link(w.url)}`);

          if (w.description) {
            console.log(`     ${brand.muted(w.description)}`);
          }

          if (i < websites.length - 1) {
            console.log(separator());
          }
        });

        console.log();
        console.log(separator());
        console.log(
          brand.dim(`  Tổng: `) +
            brand.primary.bold(`${websites.length}`) +
            brand.dim(` website`)
        );
        console.log();
      } catch (error) {
        console.log(brand.error(`\n  ● Lỗi khi đọc dữ liệu: ${error.message}\n`));
      }
    });
}
