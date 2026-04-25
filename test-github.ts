import axios from 'axios';

async function test() {
  try {
    const res = await axios.get('https://api.github.com/search/code?q=cobalt+instances');
    console.log(res.data.items.slice(0, 5).map((i: any) => i.path));
  } catch (e: any) {
    console.error(e.message);
  }
}

test();