import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { fetchFandomData, parseCoinData, parseScoreData, CoinData, ScoreData } from '../utils/fandomApi';

export function useFandomData() {
  const [coinData, setCoinData] = useState<CoinData[]>([]);
  const [scoreData, setScoreData] = useState<ScoreData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [coinLua, scoreLua] = await Promise.all([
          fetchFandomData('Module:CoinFarmingData'),
          fetchFandomData('Module:ScoreFarmingData')
        ]);
        setCoinData(parseCoinData(coinLua));
        setScoreData(parseScoreData(scoreLua));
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
