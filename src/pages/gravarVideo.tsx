import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonButton, IonToast } from '@ionic/react';
import React from 'react';
import { Camera, CameraResultType } from '@capacitor/camera';
import { Preferences } from '@capacitor/preferences';
import './gravarVideo.css';

const GravarVideo: React.FC = () => {
  const [photo, setPhoto] = React.useState<string | null>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [webcamActive, setWebcamActive] = React.useState(false);

  // Video recording state
  const [recording, setRecording] = React.useState(false);
  const [mediaRecorder, setMediaRecorder] = React.useState<MediaRecorder | null>(null);
  const recordedChunksRef = React.useRef<Blob[]>([]);
  const [recordedUrl, setRecordedUrl] = React.useState<string | null>(null);
  const [toastMessage, setToastMessage] = React.useState<string>('');

  const takePhoto = async () => {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl
      });
      setPhoto(image.dataUrl || null);
      // Salvar foto no Preferences
      const { value } = await Preferences.get({ key: 'photos' });
      let photos: string[] = value ? JSON.parse(value) : [];
      photos = [image.dataUrl || '', ...photos];
      await Preferences.set({ key: 'photos', value: JSON.stringify(photos) });
      setToastMessage('Foto salva');
    } catch (err) {
      setToastMessage('Erro ao tirar foto: ' + String(err));
    }
  };

  const startWebcam = async () => {
    setWebcamActive(true);
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
      } catch (err) {
        setToastMessage('Não foi possível acessar a webcam: ' + String(err));
        setWebcamActive(false);
      }
    } else {
      setToastMessage('getUserMedia não suportado neste navegador');
      setWebcamActive(false);
    }
  };

  const stopWebcam = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setWebcamActive(false);
  };

  const captureWebcamPhoto = async () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/png');
        setPhoto(dataUrl);
        // Salvar foto no Preferences
        const { value } = await Preferences.get({ key: 'photos' });
        let photos: string[] = value ? JSON.parse(value) : [];
        photos = [dataUrl, ...photos];
        await Preferences.set({ key: 'photos', value: JSON.stringify(photos) });
        setToastMessage('Foto capturada e salva');
      }
    }
  };

  // Iniciar gravação de vídeo via MediaRecorder
  const startRecording = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setToastMessage('getUserMedia não suportado');
      return;
    }

    try {
      const stream = (videoRef.current && (videoRef.current.srcObject as MediaStream)) || await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (videoRef.current && !videoRef.current.srcObject) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      recordedChunksRef.current = [];
      const options: MediaRecorderOptions = {};
      // Mime type com fallback
      const mimeTypes = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4'];
      for (const mt of mimeTypes) {
        if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(mt)) {
          (options as any).mimeType = mt;
          break;
        }
      }

      const mr = new MediaRecorder(stream, options);
      mr.ondataavailable = (e: BlobEvent) => {
        if (e.data && e.data.size > 0) recordedChunksRef.current.push(e.data);
      };
      mr.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: recordedChunksRef.current[0]?.type || 'video/webm' });
        const url = URL.createObjectURL(blob);
        setRecordedUrl(url);
        setToastMessage('Gravação finalizada');
      };

      mr.start();
      setMediaRecorder(mr);
      setRecording(true);
      setToastMessage('Gravando...');
    } catch (err) {
      setToastMessage('Erro ao iniciar gravação: ' + String(err));
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
    }
    setRecording(false);
    // manter a webcam ativa para preview se desejar, ou parar se quiser
  };

  const downloadRecording = () => {
    if (!recordedUrl) {
      setToastMessage('Nenhuma gravação disponível');
      return;
    }
    const a = document.createElement('a');
    a.href = recordedUrl;
    a.download = `gravacao_${Date.now()}.webm`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  // Limpar gravação
  const clearRecording = () => {
    if (recordedUrl) {
      URL.revokeObjectURL(recordedUrl);
      setRecordedUrl(null);
      recordedChunksRef.current = [];
      setToastMessage('Gravação removida');
    }
  };

  // Cleanup on unmount
  React.useEffect(() => {
    return () => {
      stopWebcam();
      if (recordedUrl) URL.revokeObjectURL(recordedUrl);
      if (mediaRecorder && mediaRecorder.state === 'recording') {
        try { mediaRecorder.stop(); } catch (e) { /* ignore */ }
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Gravar Vídeo / Tirar Foto</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Gravar Vídeo / Tirar Foto</IonTitle>
          </IonToolbar>
        </IonHeader>
        <div style={{ textAlign: 'center', marginTop: 24 }}>
          <div style={{ marginBottom: 12 }}>
            <IonButton onClick={takePhoto} style={{ marginRight: 8 }}>Tirar Foto (Mobile)</IonButton>
            <IonButton onClick={startWebcam} style={{ marginRight: 8 }}>Ativar Webcam</IonButton>
            <IonButton onClick={stopWebcam}>Desativar Webcam</IonButton>
          </div>

          <div style={{ marginBottom: 12 }}>
            <IonButton color={recording ? 'danger' : 'primary'} onClick={recording ? stopRecording : startRecording} style={{ marginRight: 8 }}>
              {recording ? 'Parar Gravação' : 'Iniciar Gravação'}
            </IonButton>
            <IonButton onClick={downloadRecording} style={{ marginRight: 8 }}>Baixar Vídeo</IonButton>
            <IonButton onClick={clearRecording}>Limpar Vídeo</IonButton>
          </div>

          {webcamActive && (
            <div style={{ marginTop: 12 }}>
              <video ref={videoRef} style={{ width: '90%', borderRadius: 8 }} autoPlay playsInline muted={!recording} controls={!!recordedUrl} />
            </div>
          )}

          <div style={{ marginTop: 12 }}>
            <button onClick={captureWebcamPhoto} style={{ padding: '8px 20px', fontSize: 16, marginRight: 8 }}>Capturar Foto</button>
            <canvas ref={canvasRef} style={{ display: 'none' }} />
          </div>

          {photo && (
            <div style={{ marginTop: 24 }}>
              <img src={photo} alt="Foto tirada" style={{ maxWidth: '90%', borderRadius: 8 }} />
            </div>
          )}

          {recordedUrl && (
            <div style={{ marginTop: 24 }}>
              <h3>Pré-visualização da gravação</h3>
              <video src={recordedUrl} controls style={{ width: '90%', borderRadius: 8 }} />
            </div>
          )}
        </div>

        <IonToast isOpen={!!toastMessage} message={toastMessage} duration={2000} onDidDismiss={() => setToastMessage('')} />
      </IonContent>
    </IonPage>
  );
};

export default GravarVideo;
