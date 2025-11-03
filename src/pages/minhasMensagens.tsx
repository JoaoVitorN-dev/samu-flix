import { 
  IonContent, 
  IonHeader, 
  IonPage, 
  IonTitle, 
  IonToolbar,
  IonList,
  IonItem,
  IonLabel,
  IonAvatar,
  IonBadge,
  IonSearchbar
} from '@ionic/react';
import React, { useState } from 'react';
import './minhasMensagens.css';

interface Message {
  id: string;
  sender: string;
  avatar: string;
  preview: string;
  timestamp: string;
  unread: boolean;
  fullMessage: string;
}

const MinhasMensagens: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  // Dados mockados de mensagens
  const [messages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'Canal do João',
      avatar: 'https://ui-avatars.com/api/?name=Canal+do+Joao&background=075f58&color=fff',
      preview: 'Obrigado por se inscrever! Não perca nossos próximos vídeos...',
      timestamp: '2 min atrás',
      unread: true,
      fullMessage: 'Obrigado por se inscrever no Canal do João! Não perca nossos próximos vídeos sobre paisagens incríveis. Ative o sininho para receber notificações!'
    },
    {
      id: 'm2',
      sender: 'Cozinha Fácil',
      avatar: 'https://ui-avatars.com/api/?name=Cozinha+Facil&background=e74c3c&color=fff',
      preview: 'Nova receita disponível! Aprenda a fazer bolo de chocolate...',
      timestamp: '1 hora atrás',
      unread: true,
      fullMessage: 'Nova receita disponível! Aprenda a fazer bolo de chocolate perfeito em apenas 30 minutos. Confira o vídeo completo no canal!'
    },
    {
      id: 'm3',
      sender: 'Produtividade Hoje',
      avatar: 'https://ui-avatars.com/api/?name=Produtividade+Hoje&background=3498db&color=fff',
      preview: 'Confira nossas 5 dicas de organização para ser mais produtivo',
      timestamp: '3 horas atrás',
      unread: false,
      fullMessage: 'Confira nossas 5 dicas de organização para ser mais produtivo no trabalho e na vida pessoal. Implemente hoje mesmo!'
    },
    {
      id: 'm4',
      sender: 'Lar Doce Lar',
      avatar: 'https://ui-avatars.com/api/?name=Lar+Doce+Lar&background=9b59b6&color=fff',
      preview: 'Transforme seu apartamento pequeno com essas ideias criativas',
      timestamp: 'Ontem',
      unread: false,
      fullMessage: 'Transforme seu apartamento pequeno com essas ideias criativas de decoração e organização. Maximize seus espaços!'
    },
    {
      id: 'm5',
      sender: 'Saúde e Movimento',
      avatar: 'https://ui-avatars.com/api/?name=Saude+e+Movimento&background=27ae60&color=fff',
      preview: 'Exercícios matinais para começar o dia com energia!',
      timestamp: 'Ontem',
      unread: false,
      fullMessage: 'Exercícios matinais para começar o dia com energia! Apenas 10 minutos podem fazer toda a diferença na sua rotina.'
    },
    {
      id: 'm6',
      sender: 'Código Fácil',
      avatar: 'https://ui-avatars.com/api/?name=Codigo+Facil&background=f39c12&color=fff',
      preview: 'Novo curso de JavaScript completo disponível',
      timestamp: '2 dias atrás',
      unread: false,
      fullMessage: 'Novo curso de JavaScript completo disponível! Do básico ao avançado, aprenda tudo o que precisa para se tornar um desenvolvedor.'
    }
  ]);

  const filteredMessages = messages.filter(msg =>
    msg.sender.toLowerCase().includes(searchText.toLowerCase()) ||
    msg.preview.toLowerCase().includes(searchText.toLowerCase())
  );

  const unreadCount = messages.filter(m => m.unread).length;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>
            Minhas Mensagens
            {unreadCount > 0 && (
              <IonBadge color="danger" style={{ marginLeft: 8 }}>
                {unreadCount}
              </IonBadge>
            )}
          </IonTitle>
        </IonToolbar>
        <IonToolbar>
          <IonSearchbar
            value={searchText}
            onIonInput={(e) => setSearchText(e.detail.value!)}
            placeholder="Buscar mensagens..."
          />
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        {selectedMessage ? (
          // Visualização de mensagem completa
          <div className="message-detail">
            <div className="message-header">
              <button 
                className="back-button" 
                onClick={() => setSelectedMessage(null)}
                aria-label="Voltar"
              >
                ← Voltar
              </button>
            </div>
            <div className="message-content">
              <div className="sender-info">
                <IonAvatar>
                  <img src={selectedMessage.avatar} alt={selectedMessage.sender} />
                </IonAvatar>
                <div>
                  <h2>{selectedMessage.sender}</h2>
                  <p className="timestamp">{selectedMessage.timestamp}</p>
                </div>
              </div>
              <div className="message-body">
                <p>{selectedMessage.fullMessage}</p>
              </div>
            </div>
          </div>
        ) : (
          // Lista de mensagens
          <IonList>
            {filteredMessages.length === 0 ? (
              <div style={{ 
                textAlign: 'center', 
                padding: '48px 16px',
                color: 'var(--ion-color-medium)'
              }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>📭</div>
                <h2>Nenhuma mensagem encontrada</h2>
                <p>Tente ajustar sua busca</p>
              </div>
            ) : (
              filteredMessages.map(message => (
                <IonItem 
                  key={message.id} 
                  button 
                  onClick={() => setSelectedMessage(message)}
                  className={message.unread ? 'message-unread' : ''}
                >
                  <IonAvatar slot="start">
                    <img src={message.avatar} alt={message.sender} />
                  </IonAvatar>
                  <IonLabel>
                    <h2>
                      {message.sender}
                      {message.unread && (
                        <IonBadge color="primary" style={{ marginLeft: 8, fontSize: 10 }}>
                          Novo
                        </IonBadge>
                      )}
                    </h2>
                    <p>{message.preview}</p>
                    <p className="timestamp-small">{message.timestamp}</p>
                  </IonLabel>
                </IonItem>
              ))
            )}
          </IonList>
        )}
      </IonContent>
    </IonPage>
  );
};

export default MinhasMensagens;
