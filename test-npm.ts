import axios from 'axios';

async function test() {
  try {
    const res = await axios.get('https://registry.npmjs.org/-/v1/search?text=instagram+downloader&size=10');
    console.log(res.data.objects.map((o: any) => o.package.name));
  } catch (e: any) {
    console.error(e.message);
  }
}

test();