import { useState, useEffect } from 'react';
import { fetchFandomData, parseCoinData, parseScoreData, CoinData, ScoreData } from '../utils/fandomApi';
import { fetchComboRegistry } from '../utils/comboApi';
import { getSessionCache, setSessionCache } from '../utils/cacheUtils';

export function useFandomData() {
  const [coinData, setCoinData] = useState<CoinData[]>([]);
  const [scoreData, setScoreData] = useState<ScoreData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        
        const cachedCoin = getSessionCache<CoinData[]>('fandom_coinData');
        const cachedScore = getSessionCache<ScoreData[]>('fandom_scoreData');
        
        // Preload combo registry in the background
        fetchComboRegistry().catch(console.error);

        if (cachedCoin && cachedScore) {
          setCoinData(cachedCoin);
          setScoreData(cachedScore);
          setLoading(false);
          return;
        }

        const [coinLua, scoreLua] = await Promise.all([
          fetchFandomData('Module:CoinFarmingData'),
          fetchFandomData('Module:ScoreFarmingData')
        ]);
        
        const parsedCoin = parseCoinData(coinLua);
        const parsedScore = parseScoreData(scoreLua);

        setCoinData(parsedCoin);
        setScoreData(parsedScore);
        
        setSessionCache('fandom_coinData', parsedCoin);
        setSessionCache('fandom_scoreData', parsedScore);
        
      } catch (err: any) {
        setError(err.message || "Failed to load data");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  return { coinData, scoreData, loading, error };
}
