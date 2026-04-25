import axios from 'axios';

async function test() {
  try {
    const res = await axios.get('https://aemt.me/download/igdl?url=https://www.instagram.com/p/C_1B_1B_1B_1/');
    console.log(res.data);
  } catch (e: any) {
    console.error(e.message);
  }
}

test();