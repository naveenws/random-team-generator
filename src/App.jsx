import React, { useState } from 'react';
import { Header } from './components/Header';
import { InputSection } from './components/InputSection';
import { TeamSettings } from './components/TeamSettings';
import { TeamResults } from './components/TeamResults';
import { generateTeams } from './utils/shuffle';
import { animeNames } from './utils/animeNames';

function App() {
  const [participants, setParticipants] = useState([""]);
  const [topics, setTopics] = useState([""]);
  
  const [formationMode, setFormationMode] = useState('members'); // 'members' or 'teams'
  const [teamCount, setTeamCount] = useState(3);
  
  const [nameStyle, setNameStyle] = useState('anime'); // 'anime' or 'custom'
  const [customNames, setCustomNames] = useState([]);

  const [generatedTeams, setGeneratedTeams] = useState([]);
  const [error, setError] = useState(null);

  const handleClearAll = () => {
    setParticipants([""]);
    setTopics([""]);
    setCustomNames([]);
    setGeneratedTeams([]);
    setError(null);
  };

  const handleGenerate = () => {
    setError(null);
    try {
      const validParticipants = participants.filter(p => p.trim() !== "");
      if (validParticipants.length === 0) {
        throw new Error("Please add at least one participant.");
      }

      const validTopics = topics.filter(t => t.trim() !== "");

      let calculatedTeams = 0;
      if (formationMode === 'teams') {
        calculatedTeams = parseInt(teamCount, 10) || 0;
      } else if (formationMode === 'members') {
        const members = parseInt(teamCount, 10) || 1;
        calculatedTeams = Math.ceil(validParticipants.length / members);
      }

      if (nameStyle === 'anime' && calculatedTeams > animeNames.length) {
        throw new Error("Anime team names are limited to 44 unique names. Reduce the number of teams or switch to Custom Names.");
      }

      const namesToUse = nameStyle === 'anime' ? animeNames : customNames.filter(n => n.trim() !== "");
      const teams = generateTeams(validParticipants, formationMode, teamCount, namesToUse, validTopics);
      setGeneratedTeams(teams);
    } catch (err) {
      setError(err.message);
    }
  };

  const hasTeams = generatedTeams.length > 0;
  const validParticipantsCount = participants.filter(p => p.trim() !== "").length;

  return (
    <div className="container">
      <Header 
        onClearAll={handleClearAll} 
        onRandomizeAgain={handleGenerate}
        hasTeams={hasTeams}
      />

      <div className="grid-layout">
        <div className="flex-col" style={{ display: 'flex' }}>
          <InputSection 
            title="Participants"
            subtitle="Add participants"
            itemType="Participants"
            items={participants}
            onChange={setParticipants}
            placeholder="Participant name"
          />

          <InputSection 
            title="Topics"
            subtitle="Add topics for each team"
            itemType="Topics"
            items={topics}
            onChange={setTopics}
            placeholder="Topic name"
          />

          <TeamSettings 
            mode={formationMode}
            setMode={setFormationMode}
            count={teamCount}
            setCount={setTeamCount}
            nameStyle={nameStyle}
            setNameStyle={setNameStyle}
            customNames={customNames}
            setCustomNames={setCustomNames}
            participantCount={validParticipantsCount}
          />

          <div style={{ marginTop: '0.25rem' }}>
            {error && (
              <div className="validation-message" style={{ marginBottom: '1rem', padding: '0.75rem', backgroundColor: 'rgba(226, 92, 92, 0.1)', borderRadius: '4px', border: '1px solid var(--danger-color)' }}>
                {error}
              </div>
            )}
            <button 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '1rem', fontSize: '1rem', height: 'auto' }}
              onClick={handleGenerate}
            >
              Generate Teams
            </button>
            <div style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
              Randomize Again reshuffles members, names, and topics.
            </div>
          </div>
        </div>

        <div>
          <TeamResults 
            teams={generatedTeams} 
            participantCount={validParticipantsCount}
            topicsCount={Math.min(topics.filter(t => t.trim() !== "").length, generatedTeams.length)}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
