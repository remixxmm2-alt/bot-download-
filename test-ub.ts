import axios from 'axios';
import * as cheerio from 'cheerio';

async function testUploadboy() {
  const url = 'https://uploadboy.com/xxxxxx.html'; // Need a real link to test
  try {
    const res = await axios.get(url);
    const $ = cheerio.load(res.data);
    const form = $('form[method="POST"]');
    const inputs: any = {};
    form.find('input').each((i, el) => {
      inputs[$(el).attr('name') as string] = $(el).attr('value');
    });
    console.log(inputs);
  } catch (e: any) {
    console.error(e.message);
  }
}

testUploadboy();