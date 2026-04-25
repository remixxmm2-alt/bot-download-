import axios from 'axios';

async function test() {
  try {
    const res = await axios.post('https://ssyoutube.com/api/convert', {
      url: 'https://www.youtube.com/watch?v=jNQXAC9IVRw'
    });
    console.log(res.data);
  } catch (e: any) {
    console.error(e.response?.data || e.message);
  }
}

test();