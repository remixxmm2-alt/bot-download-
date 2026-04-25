import axios from 'axios';
import * as cheerio from 'cheerio';

async function test() {
  try {
    const res = await axios.get('https://github.com/imputnet/cobalt/wiki/Public-Instances');
    const $ = cheerio.load(res.data);
    const links: string[] = [];
    $('a').each((i, el) => {
      const href = $(el).attr('href');
      if (href && href.includes('cobalt') && href.startsWith('https://')) {
        links.push(href);
      }
    });
    console.log([...new Set(links)]);
  } catch (e: any) {
    console.error(e.message);
  }
}

test();