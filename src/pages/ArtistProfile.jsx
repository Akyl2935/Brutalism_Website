import { useParams, Navigate } from 'react-router'
import { usePageTransition } from '../hooks/usePageTransition'
import ArtistHeader from '../components/artist/ArtistHeader'
import ArtistBio from '../components/artist/ArtistBio'
import ArtistStats from '../components/artist/ArtistStats'
import Discography from '../components/artist/Discography'
import { getArtistBySlug } from '../data/artists'
import './ArtistProfile.css'

function ArtistProfile() {
  const pageRef = usePageTransition()
  const { slug } = useParams()
  const artist = getArtistBySlug(slug)

  // Redirect if artist not found
  if (!artist) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="artist-profile-page" ref={pageRef}>
      <ArtistHeader artist={artist} />
      <ArtistBio artist={artist} />
      <ArtistStats artist={artist} />
      <Discography artist={artist} />
    </div>
  )
}

export default ArtistProfile
