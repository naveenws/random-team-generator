import * as XLSX from 'xlsx';

export async function parseExcel(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });

        if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
          throw new Error("Excel file contains no sheets.");
        }

        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];

        // Convert to array of arrays
        const rawData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        
        if (rawData.length === 0) {
          return resolve([]);
        }

        // Try to identify the best column (e.g., longest string length on average, or first text column)
        // For simplicity, let's just flatten and filter out obvious numbers if it looks like a serial col, 
        // or just take the first column that has text data.

        // Find the column index with the most non-numeric text data
        const maxCols = Math.max(...rawData.map(row => row.length));
        let bestColIndex = 0;
        let maxTextScore = -1;

        for (let col = 0; col < maxCols; col++) {
          let textScore = 0;
          for (let row = 0; row < rawData.length; row++) {
            const cell = rawData[row][col];
            if (cell !== undefined && cell !== null && cell !== "") {
              if (typeof cell === 'string' && isNaN(Number(cell))) {
                textScore++;
              }
            }
          }
          if (textScore > maxTextScore) {
            maxTextScore = textScore;
            bestColIndex = col;
          }
        }

        // Extract the best column
        const extracted = [];
        for (let row = 0; row < rawData.length; row++) {
          const cell = rawData[row][bestColIndex];
          if (cell !== undefined && cell !== null && cell !== "") {
            extracted.push(String(cell).trim());
          }
        }

        // Remove duplicates and header if it's obvious (e.g. "Name", "Participant")
        const filtered = Array.from(new Set(extracted)).filter(item => {
          const lower = item.toLowerCase();
          return lower !== 'name' && lower !== 'participants' && lower !== 'participant' && lower !== 'topic' && lower !== 'topics';
        });

        resolve(filtered);
      } catch (err) {
        reject(err);
      }
    };

    reader.onerror = (err) => reject(err);
    reader.readAsArrayBuffer(file);
  });
}

export function exportToExcel(teams, filename = "Generated_Teams") {
  // Format for export: Team Name | Assigned Topic | Member 1 | Member 2 ...
  
  const data = [];
  
  // Find max members
  let maxMembers = 0;
  teams.forEach(t => {
    if (t.members.length > maxMembers) {
      maxMembers = t.members.length;
    }
  });

  // Header row
  const header = ["Team Number", "Team Name", "Assigned Topic"];
  for (let i = 1; i <= maxMembers; i++) {
    header.push(`Member ${i}`);
  }
  data.push(header);

  // Rows
  teams.forEach(t => {
    const row = [
      t.id,
      t.name,
      t.topic || "None",
      ...t.members
    ];
    // pad with empty strings if needed
    while(row.length < header.length) {
      row.push("");
    }
    data.push(row);
  });

  const ws = XLSX.utils.aoa_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Teams");

  XLSX.writeFile(wb, `${filename}.xlsx`);
}
