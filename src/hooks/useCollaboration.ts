import { useState, useEffect, useCallback } from 'react';
import * as Y from 'yjs';
import { WebrtcProvider } from 'y-webrtc';
import { WebsocketProvider } from 'y-websocket';
import { Awareness } from 'y-protocols/awareness';
import { User } from '../types';

export interface CollaborationState {
  doc: Y.Doc;
  provider: WebrtcProvider | null;
  awareness: Awareness | null;
  connected: boolean;
  users: Map<number, any>;
}

export const useCollaboration = (roomId: string, user: User) => {
  const [state, setState] = useState<CollaborationState>({
    doc: new Y.Doc(),
    provider: null,
    awareness: null,
    connected: false,
    users: new Map(),
  });

  useEffect(() => {
    const doc = new Y.Doc();
    
    // Create WebRTC provider for P2P sync
    const provider = new WebrtcProvider(roomId, doc, {
      signaling: ['wss://signaling-server.herokuapp.com'],
      password: null,
      awareness: new Awareness(doc),
      maxConns: 20,
      filterBcConns: true,
    });

    // WebSocket fallback (optional)
    // const wsProvider = new WebsocketProvider('ws://localhost:1234', roomId, doc);

    const awareness = provider.awareness;

    // Set local user state
    awareness.setLocalStateField('user', {
      id: user.id,
      name: user.name,
      avatar: user.avatar,
      color: `hsl(${Math.random() * 360}, 70%, 60%)`,
      cursor: null,
    });

    // Listen for connection status
    provider.on('status', (event: any) => {
      setState(prev => ({ ...prev, connected: event.status === 'connected' }));
    });

    // Listen for awareness changes
    awareness.on('change', () => {
      setState(prev => ({ ...prev, users: new Map(awareness.getStates()) }));
    });

    setState({
      doc,
      provider,
      awareness,
      connected: false,
      users: new Map(),
    });

    return () => {
      provider.destroy();
      doc.destroy();
    };
  }, [roomId, user]);

  const updateCursor = useCallback((x: number, y: number) => {
    if (state.awareness) {
      state.awareness.setLocalStateField('cursor', { x, y });
    }
  }, [state.awareness]);

  return {
    ...state,
    updateCursor,
  };
};