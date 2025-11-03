import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React from 'react';
import './meusFavoritos.css';
import './ultimosVideos.css';
import { useFavorites } from '../contexts/FavoritesContext';
import { mockVideos } from '../data/mockVideos';
import VideoCard from '../components/VideoCard';

const Tab3: React.FC = () => {
  const { favorites } = useFavorites();
  
  // Filtrar apenas os vídeos que estão nos favoritos
  const favoriteVideos = mockVideos.filter(video => favorites.includes(video.id));

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Meus Favoritos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Meus Favoritos</IonTitle>
          </IonToolbar>
        </IonHeader>
        <div className="favorites-container">
          {favoriteVideos.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">❤️</div>
              <h2>Nenhum vídeo favorito ainda</h2>
              <p>Os vídeos que você favoritar aparecerão aqui</p>
            </div>
          ) : (
            <div className="videos-grid youtube-grid">
              {favoriteVideos.map(video => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab3;
