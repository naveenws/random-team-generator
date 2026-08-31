import React, { useEffect } from 'react';
import { Minus, Plus, X } from 'lucide-react';

export function TeamSettings({ 
  mode, 
  setMode, 
  count, 
  setCount, 
  nameStyle, 
  setNameStyle, 
  customNames, 
  setCustomNames,
  participantCount 
}) {
  
  const handleCountChange = (delta) => {
    setCount(prev => Math.max(1, parseInt(prev || 0) + delta));
  };

  let calculatedTeams = 0;
  if (mode === 'teams') {
    calculatedTeams = parseInt(count) || 0;
  } else if (mode === 'members') {
    const members = parseInt(count) || 1;
    calculatedTeams = participantCount > 0 ? Math.ceil(participantCount / members) : 0;
  }

  // Ensure custom names array matches calculated teams when switching or changing sizes
  useEffect(() => {
    if (nameStyle === 'custom' && calculatedTeams > 0) {
      setCustomNames(prev => {
        const newNames = [...prev];
        if (newNames.length < calculatedTeams) {
          while (newNames.length < calculatedTeams) {
            newNames.push("");
          }
        } else if (newNames.length > calculatedTeams) {
          newNames.length = calculatedTeams;
        }
        return newNames;
      });
    }
  }, [calculatedTeams, nameStyle, setCustomNames]);

  const handleCustomNameChange = (index, value) => {
    const newNames = [...customNames];
    newNames[index] = value;
    setCustomNames(newNames);
  };

  return (
    <div className="panel">
      <h2 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem' }}>Team Settings</h2>
      
      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.75rem', color: 'var(--text-muted)' }}>Formation Method</label>
        <div className="flex gap-4">
          <label className="flex items-center gap-2" style={{ cursor: 'pointer' }}>
            <input 
              type="radio" 
              checked={mode === 'members'} 
              onChange={() => setMode('members')} 
              style={{ accentColor: 'var(--primary-color)' }}
            />
            <span>Members per team</span>
          </label>
          <label className="flex items-center gap-2" style={{ cursor: 'pointer' }}>
            <input 
              type="radio" 
              checked={mode === 'teams'} 
              onChange={() => setMode('teams')}
              style={{ accentColor: 'var(--primary-color)' }}
            />
            <span>Number of teams</span>
          </label>
        </div>
      </div>

      <div style={{ marginBottom: '1.5rem' }} className="flex items-center gap-6">
        <div>
          <label style={{ display: 'block', marginBottom: '0.75rem', color: 'var(--text-muted)' }}>
            {mode === 'members' ? 'Members per team' : 'Total teams'}
          </label>
          <div className="flex items-center">
            <button 
              className="btn btn-outline" 
              style={{ padding: '0.5rem', borderRadius: '4px 0 0 4px', borderRight: 'none', height: '38px' }}
              onClick={() => handleCountChange(-1)}
            >
              <Minus size={16} />
            </button>
            <input 
              type="number" 
              value={count} 
              onChange={(e) => setCount(Math.max(1, parseInt(e.target.value) || 1))}
              style={{ width: '60px', textAlign: 'center', borderRadius: '0', borderLeft: '1px solid var(--border-color)', height: '38px', margin: 0 }}
              min="1"
            />
            <button 
              className="btn btn-outline" 
              style={{ padding: '0.5rem', borderRadius: '0 4px 4px 0', borderLeft: 'none', height: '38px' }}
              onClick={() => handleCountChange(1)}
            >
              <Plus size={16} />
            </button>
          </div>
        </div>
        
        {participantCount > 0 && (
          <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            Summary:<br/>
            <strong style={{ color: 'var(--text-main)' }}>{participantCount}</strong> participants • <strong style={{ color: 'var(--text-main)' }}>{calculatedTeams}</strong> team{calculatedTeams !== 1 ? 's' : ''}
          </div>
        )}
      </div>

      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.75rem', color: 'var(--text-muted)' }}>Team Name Style</label>
        <div className="flex gap-4 mb-4">
          <label className="flex items-center gap-2" style={{ cursor: 'pointer' }}>
            <input 
              type="radio" 
              checked={nameStyle === 'anime'} 
              onChange={() => setNameStyle('anime')} 
              style={{ accentColor: 'var(--primary-color)' }}
            />
            <span>Anime Characters</span>
          </label>
          <label className="flex items-center gap-2" style={{ cursor: 'pointer' }}>
            <input 
              type="radio" 
              checked={nameStyle === 'custom'} 
              onChange={() => setNameStyle('custom')}
              style={{ accentColor: 'var(--primary-color)' }}
            />
            <span>Custom Names</span>
          </label>
        </div>

        {nameStyle === 'custom' && calculatedTeams > 0 && (
          <div className="list-container mt-4" style={{ maxHeight: '200px' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              Provide {calculatedTeams} team names:
            </label>
            {customNames.map((name, index) => (
              <div key={index} className="input-row flex items-center gap-2 mb-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => handleCustomNameChange(index, e.target.value)}
                  placeholder={`Team ${index + 1} Name`}
                  style={{ flex: 1, margin: 0 }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
