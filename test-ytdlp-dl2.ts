import youtubedl from 'youtube-dl-exec';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

async function test() {
  const tempDir = __dirname;
  const id = uuidv4();
  const filePathTemplate = path.join(tempDir, `${id}.%(ext)s`);
  try {
    console.log('Downloading...');
    await youtubedl('https://www.youtube.com/watch?v=jNQXAC9IVRw', {
      output: filePathTemplate,
      format: 'best[filesize<50M]',
      noWarnings: true,
      noCheckCertificate: true,
    });
    
    // Find the downloaded file
    const files = fs.readdirSync(tempDir);
    const downloadedFile = files.find(f => f.startsWith(id));
    console.log('Downloaded file:', downloadedFile);
  } catch (e: any) {
    console.error('Error:', e.message);
  }
}

test();