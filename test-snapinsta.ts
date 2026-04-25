import axios from 'axios';
import * as cheerio from 'cheerio';

async function test() {
  try {
    const res = await axios.post('https://snapinsta.app/action.php', new URLSearchParams({
      url: 'https://www.instagram.com/p/DU_GdwHjLkA/',
      action: 'post'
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