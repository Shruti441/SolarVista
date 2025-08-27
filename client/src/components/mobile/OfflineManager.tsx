import { useState, useEffect, useCallback } from 'react';
import { toast } from '@/hooks/use-toast';

interface OfflineQueueItem {
  id: string;
  type: 'workorder' | 'photo' | 'reading' | 'note';
  data: any;
  timestamp: string;
  retryCount: number;
}

interface OfflineManagerState {
  isOnline: boolean;
  queue: OfflineQueueItem[];
  syncInProgress: boolean;
  lastSyncTime: Date | null;
}

class OfflineManager {
  private static instance: OfflineManager;
  private state: OfflineManagerState = {
    isOnline: navigator.onLine,
    queue: [],
    syncInProgress: false,
    lastSyncTime: null
  };
  private listeners: ((state: OfflineManagerState) => void)[] = [];
  private syncRetryTimeout: NodeJS.Timeout | null = null;

  private constructor() {
    this.initializeEventListeners();
    this.loadQueueFromStorage();
    this.startPeriodicSync();
  }

  static getInstance(): OfflineManager {
    if (!OfflineManager.instance) {
      OfflineManager.instance = new OfflineManager();
    }
    return OfflineManager.instance;
  }

  private initializeEventListeners(): void {
    window.addEventListener('online', this.handleOnline.bind(this));
    window.addEventListener('offline', this.handleOffline.bind(this));
  }

  private handleOnline(): void {
    this.state.isOnline = true;
    this.notifyListeners();
    toast({
      title: "Connection Restored",
      description: "Back online. Syncing pending data...",
    });
    this.syncPendingData();
  }

  private handleOffline(): void {
    this.state.isOnline = false;
    this.notifyListeners();
    toast({
      title: "Connection Lost",
      description: "Working offline. Data will sync when connection is restored.",
      variant: "destructive",
    });
  }

  private loadQueueFromStorage(): void {
    try {
      const stored = localStorage.getItem('offline-queue');
      if (stored) {
        this.state.queue = JSON.parse(stored);
      }
      const lastSync = localStorage.getItem('last-sync-time');
      if (lastSync) {
        this.state.lastSyncTime = new Date(lastSync);
      }
    } catch (error) {
      console.error('Failed to load offline queue:', error);
    }
  }

  private saveQueueToStorage(): void {
    try {
      localStorage.setItem('offline-queue', JSON.stringify(this.state.queue));
      if (this.state.lastSyncTime) {
        localStorage.setItem('last-sync-time', this.state.lastSyncTime.toISOString());
      }
    } catch (error) {
      console.error('Failed to save offline queue:', error);
    }
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener({ ...this.state }));
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  public addToQueue(type: OfflineQueueItem['type'], data: any): string {
    const item: OfflineQueueItem = {
      id: this.generateId(),
      type,
      data,
      timestamp: new Date().toISOString(),
      retryCount: 0
    };

    this.state.queue.push(item);
    this.saveQueueToStorage();
    this.notifyListeners();

    // If online, try to sync immediately
    if (this.state.isOnline && !this.state.syncInProgress) {
      this.syncPendingData();
    }

    return item.id;
  }

  public removeFromQueue(itemId: string): void {
    this.state.queue = this.state.queue.filter(item => item.id !== itemId);
    this.saveQueueToStorage();
    this.notifyListeners();
  }

  private async syncPendingData(): Promise<void> {
    if (this.state.syncInProgress || !this.state.isOnline || this.state.queue.length === 0) {
      return;
    }

    this.state.syncInProgress = true;
    this.notifyListeners();

    const itemsToSync = [...this.state.queue];
    const syncedItems: string[] = [];

    try {
      for (const item of itemsToSync) {
        try {
          await this.syncItem(item);
          syncedItems.push(item.id);
        } catch (error) {
          console.error(`Failed to sync item ${item.id}:`, error);
          
          // Increment retry count
          item.retryCount++;
          
          // Remove item if max retries exceeded
          if (item.retryCount >= 3) {
            console.warn(`Max retries exceeded for item ${item.id}, removing from queue`);
            syncedItems.push(item.id);
          }
        }
      }

      // Remove successfully synced items
      syncedItems.forEach(itemId => this.removeFromQueue(itemId));

      if (syncedItems.length > 0) {
        this.state.lastSyncTime = new Date();
        toast({
          title: "Sync Complete",
          description: `Successfully synced ${syncedItems.length} items`,
        });
      }

    } catch (error) {
      console.error('Sync process failed:', error);
      toast({
        title: "Sync Failed",
        description: "Will retry automatically",
        variant: "destructive",
      });
    } finally {
      this.state.syncInProgress = false;
      this.saveQueueToStorage();
      this.notifyListeners();
    }
  }

  private async syncItem(item: OfflineQueueItem): Promise<void> {
    const baseUrl = window.location.origin;
    let endpoint = '';
    let method = 'POST';
    let body = JSON.stringify(item.data);

    switch (item.type) {
      case 'workorder':
        endpoint = '/api/mobile/workorders/update';
        method = 'PUT';
        break;
      case 'photo':
        endpoint = '/api/mobile/photos/upload';
        // For photos, we'd need to handle multipart form data
        break;
      case 'reading':
        endpoint = '/api/mobile/readings';
        break;
      case 'note':
        endpoint = '/api/mobile/notes';
        break;
      default:
        throw new Error(`Unknown sync item type: ${item.type}`);
    }

    const response = await fetch(`${baseUrl}${endpoint}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  private startPeriodicSync(): void {
    // Try to sync every 30 seconds when online
    setInterval(() => {
      if (this.state.isOnline && !this.state.syncInProgress) {
        this.syncPendingData();
      }
    }, 30000);
  }

  public subscribe(listener: (state: OfflineManagerState) => void): () => void {
    this.listeners.push(listener);
    
    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  public getState(): OfflineManagerState {
    return { ...this.state };
  }

  public manualSync(): Promise<void> {
    return this.syncPendingData();
  }

  public clearQueue(): void {
    this.state.queue = [];
    this.saveQueueToStorage();
    this.notifyListeners();
  }

  public getQueueStats() {
    return {
      total: this.state.queue.length,
      byType: this.state.queue.reduce((acc, item) => {
        acc[item.type] = (acc[item.type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>),
      oldestItem: this.state.queue.length > 0 
        ? new Date(Math.min(...this.state.queue.map(item => new Date(item.timestamp).getTime())))
        : null
    };
  }
}

// Hook for using the offline manager
export function useOfflineManager() {
  const [state, setState] = useState<OfflineManagerState>(
    OfflineManager.getInstance().getState()
  );

  useEffect(() => {
    const manager = OfflineManager.getInstance();
    const unsubscribe = manager.subscribe(setState);
    
    return unsubscribe;
  }, []);

  const addToQueue = useCallback((type: OfflineQueueItem['type'], data: any) => {
    return OfflineManager.getInstance().addToQueue(type, data);
  }, []);

  const manualSync = useCallback(() => {
    return OfflineManager.getInstance().manualSync();
  }, []);

  const clearQueue = useCallback(() => {
    OfflineManager.getInstance().clearQueue();
  }, []);

  const getQueueStats = useCallback(() => {
    return OfflineManager.getInstance().getQueueStats();
  }, []);

  return {
    state,
    addToQueue,
    manualSync,
    clearQueue,
    getQueueStats
  };
}