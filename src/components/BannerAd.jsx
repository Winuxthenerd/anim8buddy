import React, { useState, useEffect, useRef } from 'react'
import './BannerAd.css'

// Import your banner images here when ready like this:
import banner1 from '../assets/ads/banner1.jpg'
import banner2 from '../assets/ads/banner2.jpg'
import banner3 from '../assets/ads/banner3.jpg'

const banners = [
  { id: 1, image: banner1, link: '#', company: 'Advertiser One' },
  { id: 2, image: banner2, link: '#', company: 'Advertiser Two' },
  { id: 3, image: banner3, link: '#', company: 'Advertiser Three' },
]

function BannerAd() {
  const [current, setCurrent] = useState(0)
  const timerRef = useRef(null)

  const resetTimer = () => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length)
    }, 7000)
  }

  useEffect(() => {
    resetTimer()
    return () => clearInterval(timerRef.current)
  }, [])

  const prev = () => {
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length)
    resetTimer()
  }

  const next = () => {
    setCurrent((prev) => (prev + 1) % banners.length)
    resetTimer()
  }

  const currentBanner = banners[current]

  return (
    <div className="banner-ad">
      <button className="banner-arrow banner-arrow-left" onClick={prev}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>

      <a href={currentBanner.link} target="_blank" rel="noreferrer" className="banner-content">
        {currentBanner.image ? (
          <img src={currentBanner.image} alt={currentBanner.company} className="banner-image" />
        ) : (
          <div className="banner-placeholder">
            <span className="banner-sponsored">Sponsored</span>
            <span className="banner-company">{currentBanner.company}</span>
            <span className="banner-cta">Your banner ad here</span>
          </div>
        )}
      </a>

      <button className="banner-arrow banner-arrow-right" onClick={next}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </button>

      <div className="banner-dots">
        {banners.map((_, index) => (
          <span
            key={index}
            className={`banner-dot ${index === current ? 'active' : ''}`}
            onClick={() => { setCurrent(index); resetTimer() }}
          />
        ))}
      </div>
    </div>
  )
}

export default BannerAd