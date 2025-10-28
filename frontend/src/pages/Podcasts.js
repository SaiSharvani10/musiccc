// Podcasts.js
import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import PodcastCard from '../components/PodcastCard';
import PodcastPlayer from '../components/PodcastPlayer';

function Podcasts() {
  const [podcasts, setPodcasts] = useState([]);
  const [currentPodcast, setCurrentPodcast] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Fix for Sidebar: Add state for activeTab!
  const [activeTab, setActiveTab] = useState('podcasts'); // default to podcasts

  useEffect(() => {
    fetch('/api/podcasts')
      .then(res => res.json())
      .then(setPodcasts);
  }, []);

  function handlePlayPodcast(podcast) {
    setCurrentPodcast(podcast);
    setIsPlaying(true);
  }
  function handlePlayPause() {
    setIsPlaying(prev => !prev);
  }
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#181a2a' }}>
      {/* Pass both required props to Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div style={{ flex: 1, padding: 32 }}>
        <h2 style={{
          fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: 16
        }}>Podcast Episodes</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            rowGap: '32px',        // vertical space between rows
            columnGap: '20px',     // horizontal space between podcasts
            marginTop: 24
          }}
        >
          {podcasts.map(podcast => (
            <PodcastCard
              key={podcast._id}
              podcast={podcast}
              onPlay={() => handlePlayPodcast(podcast)}
            />
          ))}
        </div>
        {currentPodcast && (
          <PodcastPlayer
            podcast={currentPodcast}
            isPlaying={isPlaying}
            onPlayPause={handlePlayPause}
          />
        )}
      </div>
    </div>
  );
}
export default Podcasts;
