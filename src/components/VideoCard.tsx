import React from 'react';
import { Link } from 'react-router-dom';
import './VideoCard.css';
import { useFavorites } from '../contexts/FavoritesContext';
import { IonIcon } from '@ionic/react';
import { heart, heartOutline } from 'ionicons/icons';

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
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(video.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(video.id);
  };

  return (
    <div className="video-card" role="article">
      <Link to={`/video/${video.id}`} className="thumb-wrap" aria-label={`Abrir ${video.title}`}>
        <img className="thumb" src={video.thumbnail} alt={video.title} loading="lazy" decoding="async" />
        <span className="duration">{video.duration}</span>
        <button 
          className="favorite-btn" 
          onClick={handleFavoriteClick}
          aria-label={favorited ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        >
          <IonIcon icon={favorited ? heart : heartOutline} />
        </button>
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
