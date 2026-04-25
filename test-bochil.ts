import { instagramdl } from '@bochilteam/scraper-instagram';

async function test() {
  try {
    const res = await instagramdl('https://www.instagram.com/p/DU_GdwHjLkA/');
    console.log(res);
  } catch (e: any) {
    console.error(e.message);
  }
}

test();