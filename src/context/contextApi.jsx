/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';
import logo from '../assets/logo.png';
import titleText from '../assets/fifa-worldcup-text.png';
import yearImage from '../assets/year.png';
import matchPrediction from '../assets/match-prediction.png';
import { fetchMatches } from '../api/matchInfoApi';

const branding = { logo, titleText, yearImage, matchPrediction };

const WorldCupContext = createContext(null);

/**
 * Format "2026-06-18" → "18TH JUNE 2026"
 */
function formatMatchDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  const day = date.getDate();
  const suffix =
    day === 1 || day === 21 || day === 31
      ? 'ST'
      : day === 2 || day === 22
        ? 'ND'
        : day === 3 || day === 23
          ? 'RD'
          : 'TH';
  const month = date.toLocaleString('en-US', { month: 'long' }).toUpperCase();
  const year = date.getFullYear();
  return `${day}${suffix} ${month} ${year}`;
}

/**
 * Format "02:00:00" → "TIME: 02:00 AM"
 */
function formatMatchTime(timeStr) {
  if (!timeStr) return 'TIME: --:--';

  let normalized = String(timeStr).trim();
  let ampm = null;

  const ampmMatch = normalized.match(/\b(AM|PM)\b/i);
  if (ampmMatch) {
    ampm = ampmMatch[1].toUpperCase();
    normalized = normalized.replace(/\b(AM|PM)\b/i, '').trim();
  }

  const [h = '0', m = '00'] = normalized.split(':');
  let hour = parseInt(h, 10);
  const minute = String(m || '00').padStart(2, '0');

  if (!ampm) {
    ampm = hour >= 12 ? 'PM' : 'AM';
  }

  if (hour === 0) hour = 12;
  else if (hour > 12) hour -= 12;

  return `TIME: ${String(hour).padStart(2, '0')}:${minute} ${ampm}`;
}

/**
 * Map a single API match object to the internal structure.
 */
function mapMatchToContext(match) {
  return {
    id: match.id,
    dateLabel: formatMatchDate(match.match_date),
    timeLabel: formatMatchTime(match.match_time),
    teams: [
      {
        id: match.id + '_home',
        name: match.home_team,
        flag: match.home_team_flug_url,
        side: 'home',
      },
      {
        id: match.id + '_away',
        name: match.away_team,
        flag: match.away_team_flug_url,
        side: 'away',
      },
    ],
  };
}

export function WorldCupProvider({ children }) {
  const [matches, setMatches] = useState([]);
  const [activeMatchIndex, setActiveMatchIndex] = useState(0);
  const [selectedTeamId, setSelectedTeamId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const res = await fetchMatches();
        if (!cancelled && res.success && res.data?.length) {
          const mapped = res.data.map(mapMatchToContext);
          setMatches(mapped);
          setActiveMatchIndex(0);
          setSelectedTeamId(mapped[0].teams[0].id);
        } else if (!cancelled) {
          setError('No matches available');
        }
      } catch (err) {
        if (!cancelled) setError(err.message || 'Failed to load matches');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => { cancelled = true; };
  }, []);

  const matchup = matches[activeMatchIndex] || null;

  return (
    <WorldCupContext.Provider
      value={{
        branding,
        matchup,
        matches,
        activeMatchIndex,
        setActiveMatchIndex,
        selectedTeamId,
        setSelectedTeamId,
        loading,
        error,
      }}
    >
      {children}
    </WorldCupContext.Provider>
  );
}

export function useWorldCupContext() {
  const context = useContext(WorldCupContext);

  if (!context) {
    throw new Error('useWorldCupContext must be used within a WorldCupProvider');
  }

  return context;
}
