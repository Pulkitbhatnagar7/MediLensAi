import { loadHistory, saveToHistory, deleteHistoryItem, clearHistory } from '@/lib/storage/history';
import { HistoryItem } from '@/lib/types';

describe('Local History Storage & Corruption Recovery', () => {
  let mockStore: Record<string, string> = {};

  beforeEach(() => {
    mockStore = {};
    const mockLocalStorage = {
      getItem: (key: string) => mockStore[key] || null,
      setItem: (key: string, val: string) => { mockStore[key] = String(val); },
      removeItem: (key: string) => { delete mockStore[key]; },
      clear: () => { mockStore = {}; },
      length: 0,
      key: (_i: number) => null,
    };

    Object.defineProperty(global, 'window', {
      value: { localStorage: mockLocalStorage },
      writable: true,
      configurable: true,
    });
  });

  const sampleItem: HistoryItem = {
    id: 'test_pred_1',
    timestamp: new Date().toISOString(),
    selectedSymptoms: ['fever', 'cough'],
    topMatches: [
      {
        disease: 'Common Cold',
        score: 0.85,
        matchedSymptoms: ['cough'],
        importantSymptoms: ['cough'],
        notSelectedImportant: ['runny_nose'],
      },
    ],
    modelVersion: '1.0.0',
    emergencyWarning: false,
  };

  test('saves and loads history item', () => {
    saveToHistory(sampleItem);
    const history = loadHistory();
    expect(history).toHaveLength(1);
    expect(history[0].id).toBe('test_pred_1');
  });

  test('deletes a specific history item by id', () => {
    saveToHistory(sampleItem);
    deleteHistoryItem('test_pred_1');
    const history = loadHistory();
    expect(history).toHaveLength(0);
  });

  test('clears entire history', () => {
    saveToHistory(sampleItem);
    saveToHistory({ ...sampleItem, id: 'test_pred_2' });
    expect(loadHistory()).toHaveLength(2);
    clearHistory();
    expect(loadHistory()).toHaveLength(0);
  });

  test('gracefully handles and recovers from corrupted JSON in localStorage', () => {
    mockStore['medilens_prediction_history'] = '{ corrupted invalid json content ...';
    const history = loadHistory();
    expect(history).toEqual([]);
    expect(mockStore['medilens_prediction_history']).toBeUndefined();
  });
});

