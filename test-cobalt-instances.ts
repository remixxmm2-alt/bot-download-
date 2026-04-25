import axios from 'axios';

async function test() {
  try {
    const res = await axios.get('https://raw.githubusercontent.com/imputnet/cobalt/main/docs/instances.md');
    console.log(res.data);
  } catch (e: any) {
    console.error(e.message);
  }
}

test();