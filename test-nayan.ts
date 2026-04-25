import { ndown } from 'nayan-media-downloader';

async function test() {
  try {
    const res = await ndown('https://www.instagram.com/p/DU_GdwHjLkA/');
    console.log(res);
  } catch (e: any) {
    console.error(e.message);
  }
}

test();