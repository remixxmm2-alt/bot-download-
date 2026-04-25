import instatouch from 'instatouch';

async function test() {
  try {
    const res = await instatouch.getPostMeta('https://www.instagram.com/reel/C-wX0x-I4Qz/');
    console.log(res);
  } catch (e: any) {
    console.error(e.message);
  }
}

test();