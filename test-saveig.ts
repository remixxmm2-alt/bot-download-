import axios from 'axios';
import * as cheerio from 'cheerio';

async function test() {
  try {
    const res = await axios.post('https://saveig.app/api/ajaxSearch', new URLSearchParams({
      q: 'https://www.instagram.com/p/DU_GdwHjLkA/',
      t: 'media',
      lang: 'en'
    }).toString(), {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'User-Agent': 'Mozilla/5.0',
        'X-Requested-With': 'XMLHttpRequest'
      }
    });
    console.log(res.data);
  } catch (e: any) {
    console.error(e.message);
  }
}

test();