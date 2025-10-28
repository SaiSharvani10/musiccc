// PodcastCard.js
function PodcastCard({ podcast, onPlay }) {
  return (
    <div
      onClick={onPlay}
      style={{
        background: '#1c1c27',
        borderRadius: 18,
        boxShadow: '0 2px 12px rgba(40,60,120,0.08)',
        cursor: 'pointer',
        width: 280,             // Fill grid column, allow grid to control sizing
        height: 330,               // Uniform height for tight row alignment
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden',
        border: '2px solid #222238',
        boxSizing: 'border-box',   // Prevent overflow and padding glitches
      }}
    >
      <img
        src={podcast.imageUrl || "/images/default-cover.jpg"}
        alt={podcast.title}
        style={{
          width: 190,
          height: 190,             // Uniform image height
          objectFit: 'cover',
          background: '#23233b',
          marginTop: 25,            // No extra space above image
          marginBottom: 0          // No extra space below image
        }}
      />
      <div style={{
        padding: '7px 10px',
        width: '100%',
        textAlign: 'center',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        boxSizing: 'border-box'
      }}>
        <div style={{
          fontSize: '1rem',
          fontWeight: 700,
          color: '#fff',
          marginBottom: 2,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap'
        }}>
          {podcast.title}
        </div>
        <div style={{
          fontSize: '0.88rem',
          color: '#bfc2ea',
          minHeight: 22,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          marginBottom: 2
        }}>
          {podcast.description}
        </div>
        <div style={{
          fontSize: '0.81rem',
          color: '#9ca3af'
        }}>
          {podcast.category}
        </div>
      </div>
    </div>
  );
}

export default PodcastCard;
