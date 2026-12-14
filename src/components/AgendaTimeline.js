'use client';

import React from 'react';

export default function AgendaTimeline({ agenda }) {
  if (!agenda || agenda.length === 0) return null;

  // Use a single elegant color for all items instead of alternating colors
  const colors = [
    { ring: 'var(--accent-color, #f59e0b)', badgeBg: 'var(--accent-color, #f59e0b)', badgeText: '#ffffff' },
  ];

  return (
    <div className="agenda-timeline-container">
      <div className="timeline-line"></div>
      
      {agenda.map((item, idx) => {
        const theme = colors[idx % colors.length];
        
        return (
          <div key={idx} className="timeline-item">
            {/* Left: Date */}
            <div className="timeline-date">
              <span className="date-day">{item.tglAngka}</span>
              <span className="date-month">{item.bulan}</span>
            </div>
            
            {/* Middle: Marker */}
            <div className="timeline-marker-wrap">
              <div 
                className="timeline-marker" 
                style={{ borderColor: theme.ring }}
              ></div>
            </div>
            
            {/* Right: Event Card */}
            <div className="timeline-card">
              <div 
                className="timeline-card-badge"
                style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
              >
                {item.kategori || "Kegiatan"}
              </div>
              
              <h3 className="timeline-card-title">{item.judul}</h3>
              
              <div className="timeline-card-footer">
                <div className="timeline-card-author">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                  <span>Penyelenggara</span>
                </div>
                
                <div className="timeline-card-pill">
                  {item.status || "Agenda"}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
