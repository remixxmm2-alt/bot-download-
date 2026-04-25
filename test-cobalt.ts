import axios from 'axios';

async function test() {
  try {
    const res = await axios.post('https://co.wuk.sh/api/json', {
      url: 'https://www.instagram.com/reel/C-wX0x-I4Qz/'
    }, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0'
      }
    });
    console.log(res.data);
  } catch (e: any) {
    console.error(e.response?.data || e.message);
  }
}

test();