import igdl from '@sasmeee/igdl/lib/index.js';

async function test() {
  try {
    const res = await igdl('https://www.instagram.com/p/DU_GdwHjLkA/');
    console.log(res);
  } catch (e: any) {
    console.error(e.message);
  }
}

test();