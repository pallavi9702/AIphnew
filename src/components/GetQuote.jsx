import { useEffect, useState } from 'react'

// floating button: appears after scrolling down a bit, hides again near the top (where the header is)
function GetQuote() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll) // clean up when the component is removed
  }, [])

  return (
    <a href="#enquiry" className={visible ? 'get-quote show' : 'get-quote'} aria-label="Get a quote">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 5h16v11H9l-5 4V5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
      Get Quote
    </a>
  )
}

export default GetQuote
