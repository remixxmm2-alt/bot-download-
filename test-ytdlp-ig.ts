import youtubedl from 'youtube-dl-exec';

async function test() {
  try {
    const info = await youtubedl('https://www.instagram.com/p/C_1B_1B_1B_1/', {
      dumpJson: true,
      noWarnings: true,
      noCheckCertificate: true,
    });
    console.log('IG Title:', info.title);
  } catch (e: any) {
    console.error('IG Error:', e.message);
  }
}

test();