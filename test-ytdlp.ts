import youtubedl from 'youtube-dl-exec';

async function test() {
  try {
    const info = await youtubedl('https://www.youtube.com/watch?v=jNQXAC9IVRw', {
      dumpJson: true,
      noWarnings: true,
      noCallHome: true,
      noCheckCertificate: true,
      preferFreeFormats: true,
      youtubeSkipDashManifest: true,
    });
    console.log('YT Title:', info.title);
  } catch (e: any) {
    console.error('YT Error:', e.message);
  }
}

test();