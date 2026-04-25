import axios from 'axios';

async function test() {
  try {
    const res = await axios.post('https://igram.world/api/v1/instagram/post', {
      url: 'https://www.instagram.com/p/DU_GdwHjLkA/'
    });
    console.log(res.data);
  } catch (e: any) {
    console.error(e.response?.data || e.message);
  }
}

test();