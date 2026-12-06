import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { person } from '../data/site.ts';

/** No broken links: the CV is only linked once the PDF is in public/. Build time only. */
export const hasCv = (): boolean => existsSync(join(process.cwd(), 'public', person.cvPath));
