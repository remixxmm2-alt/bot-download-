import axios from 'axios';

async function test() {
  try {
    const res = await axios.get('http://localhost:3000/api/status');
    console.log("STATUS:", res.data);
  } catch (e: any) {
    console.log("ERROR:", e.response?.data || e.message);
  }
}

test();
