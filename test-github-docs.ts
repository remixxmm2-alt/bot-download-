import axios from 'axios';

async function test() {
  try {
    const res = await axios.get('https://api.github.com/repos/imputnet/cobalt/contents/docs');
    console.log(res.data.map((f: any) => f.name));
  } catch (e: any) {
    console.error(e.message);
  }
}

test();