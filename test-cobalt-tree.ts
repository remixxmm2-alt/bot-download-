import axios from 'axios';

async function test() {
  try {
    const res = await axios.get('https://api.github.com/repos/imputnet/cobalt/git/trees/main?recursive=1');
    const files = res.data.tree.filter((t: any) => t.path.includes('instance'));
    console.log(files);
  } catch (e: any) {
    console.error(e.message);
  }
}

test();