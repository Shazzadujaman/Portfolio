import { existsSync } from 'node:fs';
import path from 'node:path';

const publicDir = path.join(process.cwd(), 'public');
const imageTypes = ['png', 'jpg', 'jpeg', 'webp'];

/** URL of an image in public/, whatever its extension, or null if it isn't there yet. */
export function findImage(name: string): string | null {
  const type = imageTypes.find((ext) => existsSync(path.join(publicDir, `${name}.${ext}`)));
  return type ? `/${name}.${type}` : null;
}

// TODO(Shazzadujaman): add public/shazzadujaman-resume.pdf. Until then the Resume link
// shows only in the local preview and goes nowhere, so visitors never get a dead link.
const resumeFile = 'shazzadujaman-resume.pdf';
const missingResume = process.env.NODE_ENV === 'development' ? '#TODO-add-resume-pdf' : null;

export const resumeUrl = existsSync(path.join(publicDir, resumeFile)) ? `/${resumeFile}` : missingResume;
