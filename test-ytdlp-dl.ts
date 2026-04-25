import youtubedl from 'youtube-dl-exec';
import fs from 'fs';

async function test() {
  try {
    console.log('Starting download...');
    await youtubedl('https://www.youtube.com/watch?v=jNQXAC9IVRw', {
      output: 'test_video.%(ext)s',
      format: 'best[filesize<50M]',
      noWarnings: true,
      noCheckCertificate: true,
    });
    console.log('Downloaded!');
  } catch (e: any) {
    console.error('Error:', e.message);
  }
}

test();