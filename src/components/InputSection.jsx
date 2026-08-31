npm run build
import React, { useRef, useState } from 'react';
import { Upload, Trash2, Plus, X } from 'lucide-react';
import { parseExcel } from '../utils/excel';

export function InputSection({ title, subtitle, items, onChange, placeholder, itemType }) {
  const fileInputRef = useRef(null);
  const [error, setError] = useState(null);

  const handleItemChange = (index, value) => {
    const newItems = [...items];
    newItems[index] = value;
    onChange(newItems);
  };

  const handleRemoveItem = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    onChange(newItems);
  };

  const handleAddItem = () => {
    onChange([...items, ""]);
  };

  const handleClear = () => {
    onChange([]);
    setError(null);
  };

  const handleImportClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (e) => {
    setError(null);
    const file = e.target.files[0];
    if (!file) return;

    try {
      const importedData = await parseExcel(file);
      if (importedData && importedData.length > 0) {
        // Filter out empty existing items and append new ones, avoiding duplicates if desired.
        // The prompt asks to create ONE SEPARATE INPUT ROW for EVERY imported participant.
        const currentNonEmpty = items.filter(i => i.trim().length > 0);
        const combined = Array.from(new Set([...currentNonEmpty, ...importedData]));
        onChange(combined);
      } else {
        setError(`No valid ${itemType.toLowerCase()} found in the Excel file.`);
      }
    } catch (err) {
      console.error(err);
      setError("Error parsing Excel file. Please ensure it's a valid .xlsx or .xls file.");
    }
    
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="panel flex-col gap-4">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{title}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{subtitle}</p>
        </div>
        <div style={{ color: 'var(--secondary-color)', fontSize: '0.875rem', fontWeight: 600 }}>
          {items.length} {items.length === 1 ? itemType.slice(0, -1) : itemType}
        </div>
      </div>

      {error && (
        <div className="validation-message mb-4" style={{ padding: '0.5rem', backgroundColor: 'rgba(226, 92, 92, 0.1)', borderRadius: '4px' }}>
          {error}
        </div>
      )}

      <div className="list-container">
        {items.map((item, index) => (
          <div key={index} className="input-row flex items-center gap-2 mb-2">
            <input
              type="text"
              value={item}
              onChange={(e) => handleItemChange(index, e.target.value)}
              placeholder={placeholder}
              style={{ flex: 1, margin: 0 }}
            />
            <button 
              className="btn-icon text-muted" 
              onClick={() => handleRemoveItem(index)}
              title="Remove"
            >
              <X size={18} />
            </button>
          </div>
        ))}
        {items.length === 0 && (
          <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', padding: '1rem 0', textAlign: 'center' }}>
            No {itemType.toLowerCase()} added yet.
          </div>
        )}
      </div>

      <div className="flex items-center mt-2 mb-4">
        <button className="btn btn-ghost" onClick={handleAddItem} style={{ paddingLeft: 0 }}>
          <Plus size={16} />
          <span>Add {itemType.slice(0, -1)}</span>
        </button>
      </div>

      <div className="flex justify-between" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
        <input 
          type="file" 
          accept=".xlsx, .xls" 
          style={{ display: 'none' }} 
          ref={fileInputRef}
          onChange={handleFileChange}
        />
        <button className="btn btn-outline" onClick={handleImportClick}>
          <Upload size={16} />
          <span>Import Excel</span>
        </button>
        <button className="btn btn-ghost" onClick={handleClear}>
          <Trash2 size={16} />
          <span>Clear</span>
        </button>
      </div>
    </div>
  );
}
