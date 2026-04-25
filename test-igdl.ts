import * as igdl from 'instagram-dl';

async function test() {
  try {
    console.log(igdl);
  } catch (e: any) {
    console.error(e.message);
  }
}

test();