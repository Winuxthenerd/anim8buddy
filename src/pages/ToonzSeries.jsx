import  { useRef } from 'react'
import MovieCard from '../components/MovieCard'
import './ToonzSeries.css'
import BannerAd from '../components/BannerAd'

const categories = [
  {
    name: 'Netflix Series',
    page: 'netflix-series',
    color: '#e50914',
    series: [
      { title: 'Arcane', year: 2021 },
      { title: 'Blue Eye Samurai', year: 2023 },
      { title: 'Castlevania', year: 2017 },
      { title: 'The Witcher: Nightmare of the Wolf', year: 2021 },
      { title: 'Cyberpunk Edgerunners', year: 2022 },
    ],
  },
  {
    name: 'Korean Series',
    page: 'korean-series',
    color: '#6c5ce7',
    series: [
      { title: 'Solo Leveling', year: 2024 },
      { title: 'The God of High School', year: 2020 },
      { title: 'Tower of God', year: 2020 },
      { title: 'Noblesse', year: 2020 },
      { title: 'Seasons of Blossom', year: 2022 },
    ],
  },
  {
    name: 'Japanese Series',
    page: 'japanese-series',
    color: '#ff6b35',
    series: [
      { title: 'Attack on Titan', year: 2013 },
      { title: 'Demon Slayer', year: 2019 },
      { title: 'Jujutsu Kaisen', year: 2020 },
      { title: 'One Piece', year: 1999 },
      { title: 'Naruto', year: 2002 },
    ],
  },
]

function SeriesRow({ category, setPage }) {
  const viewportRef = useRef(null)

  return (
    <div className="series-section">
      <div className="series-section-header">
        <h2 className="series-name">{category.name}</h2>
        <button className="view-all-btn" onClick={() => setPage(category.page)}>
          View All →
        </button>
      </div>
      <div className="series-viewport" ref={viewportRef}>
        <div className="series-track">
          {category.series.map((item, index) => (
            <div className="series-card" key={index}>
              <MovieCard
                title={item.title}
                year={item.year}
                color={category.color}
                hideButton={true}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ToonzSeries({ setPage }) {
  return (
    <div className="toonzseries">
      <div className="toonzseries-header">
        <h1 className="toonzseries-title">ToonzSeries</h1>
        <p className="toonzseries-subtitle">Browse series by category <br></br> Click View All to see the full catalog.</p>
      </div>
      <BannerAd />
      {categories.map((category) => (
        <SeriesRow key={category.name} category={category} setPage={setPage} />
      ))}
    </div>
  )
}

export default ToonzSeries