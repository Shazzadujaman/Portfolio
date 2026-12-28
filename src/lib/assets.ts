import { existsSync } from 'node:fs';
import path from 'node:path';

const publicDir = path.join(process.cwd(), 'public');
const imageTypes = ['png', 'jpg', 'jpeg', 'webp'];

/** URL of an image in public/projects/ or public/, whatever its extension, or null if it isn't there yet. */
export function findImage(name: string): string | null {
  for (const folder of ['projects/', '']) {
    const type = imageTypes.find((ext) => existsSync(path.join(publicDir, `${folder}${name}.${ext}`)));
    if (type) return `/${folder}${name}.${type}`;
  }
  return null;
}

const resumeFile = 'shazzadujaman-resume.pdf';

/** URL of the resume, or null if the file is missing, which hides the Resume links. */
export const resumeUrl = existsSync(path.join(publicDir, resumeFile)) ? `/${resumeFile}` : null;
