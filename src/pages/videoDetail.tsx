import React from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonButton } from '@ionic/react';
import mockVideos from '../data/mockVideos';
import './videoDetail.css';
import { Preferences } from '@capacitor/preferences';

const VideoDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const history = useHistory();
  const [video, setVideo] = React.useState<any | null>(null);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => {
    const load = async () => {
      // try preferences first (user may have removed items)
      try {
        const { value } = await Preferences.get({ key: 'videos' });
        const list = value ? JSON.parse(value) : mockVideos;
        const found = list.find((v: any) => v.id === id) || mockVideos.find(v => v.id === id);
        setVideo(found || null);
      } catch (e) {
        const found = mockVideos.find(v => v.id === id);
        setVideo(found || null);
      }
    };
    load();
  }, [id]);

  if (!video) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar>
            <IonTitle>Vídeo não encontrado</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <p>Não foi possível encontrar o vídeo solicitado.</p>
          <IonButton onClick={() => history.goBack()}>Voltar</IonButton>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{video.title}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <div className="player-wrap">
          {!playing ? (
            <div className="player-poster" style={{ backgroundImage: `url(${video.thumbnail})` }}>
              <button className="play-btn" onClick={() => setPlaying(true)} aria-label="Reproduzir">►</button>
            </div>
          ) : (
            <video className="player-video" controls autoPlay poster={video.thumbnail}>
              <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4" />
              Seu navegador não suporta vídeo.
            </video>
          )}
        </div>
        <div className="video-info ion-padding">
          <h2>{video.title}</h2>
          <p className="sub">{video.channel} • {video.views} • {video.publishedAt}</p>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default VideoDetail;
