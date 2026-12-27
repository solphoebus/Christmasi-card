import { StrictMode, useState, useEffect } from 'react'

import { Experience } from '@components'
import { GUI } from '@components/helpers'

export default function App() {
  const [letter, setLetter] = useState(false)
  const [count, setCount] = useState<number | null>(null)
  useEffect(() => { if (count === null || count === 0) return; const timer = window.setTimeout(() => setCount(count - 1), 1000); return () => window.clearTimeout(timer) }, [count])
  return (
    <>
      <GUI />
      <nav className="kashu-nav" aria-label="Christmas cards">
        <a href="?variant=tree">Christmas tree</a>
        <a href="?variant=sleigh">Santa's sleigh</a>
        <button onClick={() => setLetter(true)}>New Year ♡</button>
      </nav>
      {letter && <section className="kashu-letter" role="dialog" aria-modal="true" aria-label="New Year letter">
        <article><button className="kashu-close" onClick={() => setLetter(false)} aria-label="Close letter">×</button>
          <div>⋆ ˚｡⋆୨୧˚ ⋆｡˚ ✧</div>
          <h1>Happy New Year, Princess Kashu</h1>
          <p>You are the brightest star in the night sky and the only constant in an infinite ever changing universe.</p>
          <p>More cuddles, more sunsets, more beautiful little cafes and more precious ordinary afternoons together. I am so incredibly proud of you my sweet sweet moon puff baby.</p>
          <p>I LOVEEEEE YOU MY SWEET SWEET PRINCESS ♡</p>
          <p>To infinity and beyond &lt;3<br/>Forever yours, Ronnieeee 😋⭐️💌</p>
          <button onClick={() => setCount(10)} disabled={count !== null && count > 0}>{count === null ? 'Make a wish' : count === 0 ? '2027 ♡ Celebrate again' : count}</button>
          {count === 0 && <div className="kashu-fireworks" aria-hidden="true">{Array.from({length: 9}, (_, i) => <i key={i} style={{left: (i * 37 % 95) + '%', top: (i * 23 % 80) + '%', animationDelay: i * .2 + 's'}}>✦</i>)}</div>}
        </article>
      </section>}

      <StrictMode>
        <Experience />
      </StrictMode>
    </>
  )
}
