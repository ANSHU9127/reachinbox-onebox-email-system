
import { useState } from 'react';
export default function Home() {
  const [data, setData] = useState([]);

  async function search() {
    const q = document.getElementById('q').value;
    const res = await fetch('http://localhost:3001/emails/search?q='+q);
    setData(await res.json());
  }

  return (
    <div>
      <input id="q" placeholder="Search emails"/>
      <button onClick={search}>Search</button>
      {data.map((e,i)=><div key={i}>{e._source.subject}</div>)}
    </div>
  );
}
