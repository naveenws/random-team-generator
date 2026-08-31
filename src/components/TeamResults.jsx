import React from 'react';
import { Download } from 'lucide-react';
import { exportToExcel } from '../utils/excel';

export function TeamResults({ teams, participantCount, topicsCount }) {
  if (!teams || teams.length === 0) {
    return (
      <div>
        <h2 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem' }}>Generated Teams</h2>
        <div className="panel flex items-center justify-center" style={{ minHeight: '300px', color: 'var(--text-muted)' }}>
          Generated teams will appear here.
        </div>
      </div>
    );
  }

  const handleDownload = () => {
    exportToExcel(teams);
  };

  const membersPerTeam = teams[0].members.length;
  let membersStr = `${membersPerTeam}`;
  const maxMembers = Math.max(...teams.map(t => t.members.length));
  if (membersPerTeam !== maxMembers) {
    membersStr = `${Math.min(...teams.map(t => t.members.length))}-${maxMembers}`;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Generated Teams</h2>
        <button className="btn btn-outline" onClick={handleDownload}>
          <Download size={16} />
          <span>Download Results</span>
        </button>
      </div>

      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-label">Teams</span>
          <span className="stat-value">{teams.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Participants</span>
          <span className="stat-value">{participantCount}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Members / Team</span>
          <span className="stat-value">{membersStr}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Topics Used</span>
          <span className="stat-value">{topicsCount}</span>
        </div>
      </div>

      <div className="team-grid">
        {teams.map(team => (
          <div key={team.id} className="team-card">
            <div className="team-card-header">
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>TEAM {team.id}</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--text-main)' }}>{team.name}</div>
              {team.topic && (
                <div style={{ marginTop: '0.5rem', color: 'var(--secondary-color)', fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--text-muted)', marginRight: '0.5rem' }}>Topic:</span>
                  {team.topic}
                </div>
              )}
            </div>
            <div className="team-card-body">
              <ul className="member-list">
                {team.members.map((member, idx) => (
                  <li key={idx}>
                    <span className="member-number">{idx + 1}</span>
                    <span style={{ color: 'var(--text-main)' }}>{member}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
