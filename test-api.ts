import axios from 'axios';

async function test() {
  try {
    const res = await axios.get('https://api.vreden.my.id/api/igdl?url=https://www.instagram.com/reel/C-wX0x-I4Qz/');
    console.log(res.data);
  } catch (e: any) {
    console.error(e.message);
  }
}

test();