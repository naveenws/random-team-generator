export function shuffleArray(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export function generateTeams(participants, mode, count, teamNames, topics) {
  if (!participants || participants.length === 0) {
    throw new Error("No participants available.");
  }

  let numTeams = 0;
  if (mode === "teams") {
    numTeams = parseInt(count, 10);
    if (isNaN(numTeams) || numTeams <= 0) {
      throw new Error("Invalid number of teams.");
    }
    if (numTeams > participants.length) {
      throw new Error("Number of teams cannot exceed number of participants.");
    }
  } else if (mode === "members") {
    const membersPerTeam = parseInt(count, 10);
    if (isNaN(membersPerTeam) || membersPerTeam <= 0) {
      throw new Error("Invalid members per team.");
    }
    numTeams = Math.ceil(participants.length / membersPerTeam);
  }

  if (numTeams <= 0) {
    throw new Error("Cannot generate 0 teams.");
  }

  if (teamNames.length < numTeams) {
    throw new Error(`Need at least ${numTeams} unique team names, but got ${teamNames.length}.`);
  }

  const shuffledParticipants = shuffleArray(participants);
  const selectedNames = shuffleArray(teamNames).slice(0, numTeams);
  
  let assignedTopics = [];
  if (topics && topics.length > 0) {
    if (topics.length < numTeams) {
      throw new Error(`Need at least ${numTeams} topics, but got ${topics.length}.`);
    }
    assignedTopics = shuffleArray(topics).slice(0, numTeams);
  }

  // Initialize teams
  const teams = Array.from({ length: numTeams }, (_, i) => ({
    id: i + 1,
    name: selectedNames[i],
    topic: assignedTopics.length > 0 ? assignedTopics[i] : null,
    members: []
  }));

  // Distribute participants as evenly as possible
  shuffledParticipants.forEach((p, index) => {
    teams[index % numTeams].members.push(p);
  });

  return teams;
}
