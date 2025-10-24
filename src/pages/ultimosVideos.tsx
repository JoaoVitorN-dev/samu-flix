import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React from 'react';
import { useIonViewWillEnter } from '@ionic/react';
import { Preferences } from '@capacitor/preferences';
import VideoCard, { Video } from '../components/VideoCard';
import mockVideos from '../data/mockVideos';
import './ultimosVideos.css';

const UltimosVideos: React.FC = () => {
  const [videos, setVideos] = React.useState<Video[]>([]);

  const loadVideos = async () => {
    try {
      const { value } = await Preferences.get({ key: 'videos' });
      if (value) {
        setVideos(JSON.parse(value));
      } else {
        setVideos(mockVideos);
      }
    } catch (e) {
      setVideos(mockVideos);
    }
  };

  useIonViewWillEnter(() => {
    loadVideos();
  });

  const removerVideo = async (id: string) => {
    const filtrados = videos.filter(v => v.id !== id);
    setVideos(filtrados);
    await Preferences.set({ key: 'videos', value: JSON.stringify(filtrados) });
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Últimos Vídeos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Últimos Vídeos</IonTitle>
          </IonToolbar>
        </IonHeader>

        <div className="videos-grid" style={{ padding: 16, display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center' }}>
          {videos.map(video => (
            <VideoCard key={video.id} video={video} onRemove={removerVideo} />
          ))}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default UltimosVideos;
