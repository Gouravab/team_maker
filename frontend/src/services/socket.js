import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

export function createRoomSocket(joinCode, onEvent, onConnected, onError) {
  // Construct WebSocket URL from current window location
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const wsUrl = `${protocol}//${window.location.host}/ws`;

  const client = new Client({
    webSocketFactory: () => new SockJS(wsUrl),
    reconnectDelay: 5000,
    onConnect: () => {
      client.subscribe(`/topic/room/${joinCode}`, (message) => {
        const payload = JSON.parse(message.body);
        onEvent(payload);
      });

      if (onConnected) {
        onConnected();
      }
    },
    onStompError: (frame) => {
      if (onError) {
        onError(frame.headers['message']);
      }
    },
    debug: () => {}
  });

  client.activate();

  return client;
}
