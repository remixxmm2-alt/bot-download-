import { instagramGetUrl } from 'instagram-url-direct';

async function test() {
  try {
    const res = await instagramGetUrl('https://www.instagram.com/reel/C-wX0x-I4Qz/');
    console.log(JSON.stringify(res, null, 2));
  } catch (e: any) {
    console.error(e.message);
  }
}

test();