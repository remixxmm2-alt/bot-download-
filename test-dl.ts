import ytdl from '@distube/ytdl-core';
import ig from 'instagram-url-direct';
import axios from 'axios';
import * as cheerio from 'cheerio';

async function test() {
  try {
    const info = await ytdl.getInfo('https://www.youtube.com/watch?v=jNQXAC9IVRw');
    console.log('YT Title:', info.videoDetails.title);
  } catch (e: any) {
    console.error('YT Error:', e.message);
  }

  try {
    const igInfo = await ig('https://www.instagram.com/p/C_1B_1B_1B_1/');
    console.log('IG Info:', igInfo);
  } catch (e: any) {
    console.error('IG Error:', e.message);
  }
}

test();