import { instagramGetUrl } from 'instagram-url-direct';

async function test() {
  try {
    const res = await instagramGetUrl('https://www.instagram.com/p/C_1B_1B_1B_1/');
    console.log(res);
  } catch (e: any) {
    console.error(e.message);
  }
}

test();