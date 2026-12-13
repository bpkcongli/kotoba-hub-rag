import { inspectHumanAudit } from '@eval02/rating-audit-review';
import { writeHumanAudit } from '@eval02/rating-audit-workspace';

const [action, directory, output, ...extra] = process.argv.slice(2);

if (!directory || extra.length > 0) {
  throw new Error(
    'Gunakan prepare new-audit-directory; inspect audit-directory; resolve audit-directory new-reviewed-directory',
  );
}

if (action === 'prepare' && !output) {
  console.log(JSON.stringify(await writeHumanAudit(directory), null, 2));
} else if (action === 'inspect' && !output) {
  console.log(JSON.stringify(await inspectHumanAudit(directory), null, 2));
} else if (action === 'resolve' && output) {
  console.log(JSON.stringify(await inspectHumanAudit(directory, output), null, 2));
} else {
  throw new Error('Argumen audit manusia tidak sesuai action');
}
