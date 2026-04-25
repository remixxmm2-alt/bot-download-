import youtubedl from 'youtube-dl-exec';

async function test() {
  try {
    const info = await youtubedl('https://uploadboy.com/xxxxxx.html', {
      dumpJson: true,
      noWarnings: true,
    });
    console.log(info.title);
  } catch (e: any) {
    console.error(e.message);
  }
}

test();