import React from 'react'
import './AdBanner.css'

function AdBanner({ type = 'banner', image, link, alt }) {
  return (
    <div className={`ad-container ad-${type}`}>
      {image ? (
        <a href={link || '#'} target="_blank" rel="noreferrer">
          <img src={image} alt={alt || 'Advertisement'} className="ad-image" />
        </a>
      ) : (
        <div className="ad-placeholder">
          <span className="ad-label">Advertisement</span>
          {type === 'video' && (
            <div className="ad-video-placeholder">
              <span>▶ Video Ad</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default AdBanner