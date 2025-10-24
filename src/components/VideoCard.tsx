import React from 'react';
import { Link } from 'react-router-dom';
import './VideoCard.css';

export interface Video {
  id: string;
  title: string;
  channel: string;
  thumbnail: string;
  views: string;
  duration: string;
  publishedAt: string;
}

const VideoCard: React.FC<{ video: Video; onRemove?: (id: string) => void }> = ({ video, onRemove }) => {
  return (
    <div className="video-card" role="article">
      <Link to={`/video/${video.id}`} className="thumb-wrap" aria-label={`Abrir ${video.title}`}>
        <img className="thumb" src={video.thumbnail} alt={video.title} loading="lazy" decoding="async" />
        <span className="duration">{video.duration}</span>
      </Link>
      <div className="meta">
        <Link to={`/video/${video.id}`} className="title" style={{ textDecoration: 'none', color: 'inherit' }}>{video.title}</Link>
        <div className="sub">{video.channel} • {video.views} • {video.publishedAt}</div>
      </div>
      {onRemove && (
        <button className="remove-btn" onClick={() => onRemove(video.id)} aria-label={`Remover ${video.title}`}>
          ×
        </button>
      )}
    </div>
  );
};

export default VideoCard;
