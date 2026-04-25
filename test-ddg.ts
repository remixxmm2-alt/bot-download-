import axios from 'axios';
import * as cheerio from 'cheerio';

async function test() {
  try {
    const res = await axios.get('https://html.duckduckgo.com/html/?q=instagram+downloader+api+free');
    const $ = cheerio.load(res.data);
    $('.result__url').each((i, el) => {
      console.log($(el).text().trim());
    });
  } catch (e: any) {
    console.error(e.message);
  }
}

test();