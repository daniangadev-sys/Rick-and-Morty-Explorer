import { useState, useEffect, useCallback } from 'react';

const API_BASE = 'https://rickandmortyapi.com/api/character';

const STATUS_COLORS = {
  Alive: '#4caf50',
  Dead: '#f44336',
  unknown: '#9e9e9e',
};

function CharacterCard({ character, onClick }) {
  return (
    <div onClick={() => onClick(character)} style={styles.card}>
      <img src={character.image} alt={character.name} style={styles.cardImage} />
      <div style={styles.cardBody}>
        <h3 style={styles.cardName}>{character.name}</h3>
        <div style={styles.statusRow}>
          <span
            style={{
              ...styles.statusDot,
              background: STATUS_COLORS[character.status] || '#9e9e9e',
            }}
          />
          <span style={styles.statusText}>
            {character.status} — {character.species}
          </span>
        </div>
        <p style={styles.cardMeta}>
          <span style={styles.metaLabel}>Last seen:</span>
          <br />
          {character.location.name}
        </p>
      </div>
    </div>
  );
}

function Modal({ character, onClose }) {
  if (!character) return null;
  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button style={styles.closeBtn} onClick={onClose}>✕</button>
        <img src={character.image} alt={character.name} style={styles.modalImage} />
        <div style={styles.modalBody}>
          <h2 style={styles.modalName}>{character.name}</h2>
          <div style={styles.statusRow}>
            <span
              style={{
                ...styles.statusDot,
                background: STATUS_COLORS[character.status] || '#9e9e9e',
              }}
            />
            <span style={styles.statusText}>
              {character.status} · {character.species} · {character.gender}
            </span>
          </div>
          <div style={styles.modalGrid}>
            <div style={styles.modalField}>
              <span style={styles.metaLabel}>Origin</span>
              <span>{character.origin.name}</span>
            </div>
            <div style={styles.modalField}>
              <span style={styles.metaLabel}>Location</span>
              <span>{character.location.name}</span>
            </div>
            <div style={styles.modalField}>
              <span style={styles.metaLabel}>Episodes</span>
              <span>{character.episode.length}</span>
            </div>
            <div style={styles.modalField}>
              <span style={styles.metaLabel}>Type</span>
              <span>{character.type || '—'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selected, setSelected] = useState(null);

  const fetchCharacters = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ page });
      if (search) params.append('name', search);
      if (status) params.append('status', status);

      const res = await fetch(`${API_BASE}?${params}`);
      if (!res.ok) {
        if (res.status === 404) {
          setCharacters([]);
          setTotalPages(1);
          setLoading(false);
          return;
        }
        throw new Error('Failed to fetch');
      }
      const data = await res.json();
      setCharacters(data.results);
      setTotalPages(data.info.pages);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [page, search, status]);

  useEffect(() => {
    fetchCharacters();
  }, [fetchCharacters]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setPage(1);
  }, [search, status]);

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <h1 style={styles.title}>Rick & Morty Explorer</h1>
        <p style={styles.subtitle}>Browse all {826} characters from the show</p>
      </header>

      <div style={styles.controls}>
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={styles.select}
        >
          <option value="">All statuses</option>
          <option value="alive">Alive</option>
          <option value="dead">Dead</option>
          <option value="unknown">Unknown</option>
        </select>
      </div>

      {error && <p style={styles.error}>{error}</p>}

      {loading ? (
        <div style={styles.loadingGrid}>
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} style={styles.skeleton} />
          ))}
        </div>
      ) : characters.length === 0 ? (
        <p style={styles.empty}>No characters found. Try a different search.</p>
      ) : (
        <div style={styles.grid}>
          {characters.map((c) => (
            <CharacterCard key={c.id} character={c} onClick={setSelected} />
          ))}
        </div>
      )}

      <div style={styles.pagination}>
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          style={styles.pageBtn}
        >
          ← Prev
        </button>
        <span style={styles.pageInfo}>
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          style={styles.pageBtn}
        >
          Next →
        </button>
      </div>

      <Modal character={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    background: '#0a0a0f',
    color: '#e8e8e8',
    fontFamily: "'Segoe UI', system-ui, sans-serif",
    padding: '0 0 4rem',
  },
  header: {
    textAlign: 'center',
    padding: '3rem 1rem 1.5rem',
    borderBottom: '1px solid #1e1e2e',
  },
  title: {
    fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
    fontWeight: 700,
    margin: '0 0 0.5rem',
    background: 'linear-gradient(135deg, #97ef83, #00b4d8)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    color: '#888',
    margin: 0,
    fontSize: '0.95rem',
  },
  controls: {
    display: 'flex',
    gap: '1rem',
    padding: '1.5rem',
    maxWidth: '900px',
    margin: '0 auto',
    flexWrap: 'wrap',
  },
  input: {
    flex: 1,
    minWidth: '200px',
    padding: '0.65rem 1rem',
    borderRadius: '8px',
    border: '1px solid #2a2a3e',
    background: '#12121c',
    color: '#e8e8e8',
    fontSize: '0.95rem',
    outline: 'none',
  },
  select: {
    padding: '0.65rem 1rem',
    borderRadius: '8px',
    border: '1px solid #2a2a3e',
    background: '#12121c',
    color: '#e8e8e8',
    fontSize: '0.95rem',
    cursor: 'pointer',
    outline: 'none',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '1.25rem',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1.5rem',
  },
  loadingGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '1.25rem',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1.5rem',
  },
  skeleton: {
    height: '300px',
    borderRadius: '12px',
    background: 'linear-gradient(90deg, #1a1a2e 25%, #1e1e38 50%, #1a1a2e 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
  },
  card: {
    background: '#12121c',
    borderRadius: '12px',
    overflow: 'hidden',
    border: '1px solid #1e1e2e',
    cursor: 'pointer',
    transition: 'transform 0.2s, border-color 0.2s',
  },
  cardImage: {
    width: '100%',
    display: 'block',
    aspectRatio: '1',
    objectFit: 'cover',
  },
  cardBody: {
    padding: '0.85rem',
  },
  cardName: {
    margin: '0 0 0.4rem',
    fontSize: '0.95rem',
    fontWeight: 600,
    color: '#e8e8e8',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  statusRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    marginBottom: '0.5rem',
  },
  statusDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    flexShrink: 0,
  },
  statusText: {
    fontSize: '0.8rem',
    color: '#aaa',
  },
  cardMeta: {
    margin: 0,
    fontSize: '0.78rem',
    color: '#666',
    lineHeight: 1.5,
  },
  metaLabel: {
    color: '#555',
    textTransform: 'uppercase',
    fontSize: '0.7rem',
    letterSpacing: '0.05em',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '1.5rem',
    padding: '2.5rem 1rem 0',
  },
  pageBtn: {
    padding: '0.5rem 1.25rem',
    borderRadius: '8px',
    border: '1px solid #2a2a3e',
    background: '#12121c',
    color: '#e8e8e8',
    cursor: 'pointer',
    fontSize: '0.9rem',
    transition: 'background 0.2s',
  },
  pageInfo: {
    color: '#888',
    fontSize: '0.9rem',
  },
  error: {
    textAlign: 'center',
    color: '#f44336',
    padding: '2rem',
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    padding: '3rem',
  },
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.75)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '1rem',
  },
  modal: {
    background: '#12121c',
    borderRadius: '16px',
    border: '1px solid #2a2a3e',
    maxWidth: '480px',
    width: '100%',
    overflow: 'hidden',
    position: 'relative',
  },
  closeBtn: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    background: 'rgba(0,0,0,0.5)',
    border: 'none',
    color: '#fff',
    borderRadius: '50%',
    width: '32px',
    height: '32px',
    cursor: 'pointer',
    fontSize: '14px',
    zIndex: 1,
  },
  modalImage: {
    width: '100%',
    display: 'block',
    maxHeight: '300px',
    objectFit: 'cover',
  },
  modalBody: {
    padding: '1.25rem',
  },
  modalName: {
    margin: '0 0 0.5rem',
    fontSize: '1.3rem',
    fontWeight: 700,
    color: '#e8e8e8',
  },
  modalGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
    marginTop: '1rem',
  },
  modalField: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    fontSize: '0.85rem',
    color: '#aaa',
  },
};