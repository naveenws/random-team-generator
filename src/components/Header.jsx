import React from 'react';
import { Users, RotateCcw, Trash2 } from 'lucide-react';

export function Header({ onClearAll, onRandomizeAgain, hasTeams }) {
  return (
    <header className="header flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div style={{ color: 'var(--primary-color)' }}>
          <Users size={32} />
        </div>
        <div>
          <h1 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Random Team Generator</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            Create balanced teams and assign topics randomly
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={onClearAll} className="btn btn-outline" title="Clear All">
          <Trash2 size={16} />
          <span>Clear All</span>
        </button>
        <button 
          onClick={onRandomizeAgain} 
          className="btn btn-primary" 
          disabled={!hasTeams}
          title="Randomize Again"
        >
          <RotateCcw size={16} />
          <span>Randomize Again</span>
        </button>
      </div>
    </header>
  );
}
