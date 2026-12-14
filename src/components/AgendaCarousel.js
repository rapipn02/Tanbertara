'use client';

import { useState, useRef } from 'react';

export default function AgendaCarousel({ agenda }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const hoverTimeoutRef = useRef(null);

  if (!agenda || agenda.length === 0) return null;

  const handleMouseEnter = (idx) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveIndex(idx);
    }, 250); // 250ms intentional hover delay
  };

  const handleMouseLeaveCard = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
  };

  const handleContainerMouseLeave = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveIndex(0);
    }, 200); // 200ms reset delay
  };

  return (
    <div className="agenda-accordion-container" onMouseLeave={handleContainerMouseLeave}>
      <div className="accordion-wrapper">
        {agenda.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={idx}
              className={`accordion-card ${isActive ? 'active' : ''}`}
              onMouseEnter={() => handleMouseEnter(idx)}
              onMouseLeave={handleMouseLeaveCard}
              onClick={() => {
                if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
                setActiveIndex(idx);
              }}
            >
              <div className="card-media">
                <img src={item.gambar} alt={item.judul} />
              </div>

              <div className="card-info">
                <span className="card-date-label">{item.hari}, {item.tglAngka} {item.bulan}</span>
                <h4>{item.judul}</h4>
                <p className="card-loc">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                  {item.lokasi}
                </p>
              </div>

              <div className="card-preview-overlay">
                <span className="card-preview-num">{idx + 1}</span>
              </div>
            </div>
          );
        })}
      </div>

      <style jsx>{`
        .agenda-accordion-container {
          position: relative;
          width: 100%;
          padding: 32px 0 10px 0;
        }

        .accordion-wrapper {
          display: flex;
          gap: 24px;
          width: 100%;
          height: 500px;
          align-items: center;
        }

        .accordion-card {
          position: relative;
          flex: 1;
          height: 440px;
          border-radius: 20px;
          background: #ffffff;
          overflow: hidden;
          transition: flex 1.2s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 1.2s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 1.2s cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 1.2s cubic-bezier(0.16, 1, 0.3, 1);
          cursor: pointer;
          border: 1px solid rgba(13, 46, 34, 0.08);
          box-shadow: 0 4px 15px rgba(0,0,0,0.015);
          will-change: flex, transform, box-shadow;
        }

        .accordion-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }

        .accordion-card.active {
          flex: 4.5;
          height: 480px;
          z-index: 5;
          cursor: default;
          box-shadow: 0 20px 40px rgba(13, 46, 34, 0.08);
          border-color: rgba(13, 46, 34, 0.12);
        }

        .accordion-card.active:hover {
          transform: translateY(-4px);
          box-shadow: 0 30px 60px rgba(13, 46, 34, 0.15);
          border-color: var(--accent-color);
        }

        .card-media {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
        }

        .card-media::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.25) 60%, rgba(0, 0, 0, 0) 100%);
          z-index: 2;
        }

        .card-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform;
        }

        .accordion-card.active:hover .card-media img {
          transform: scale(1.02);
        }

        .card-info {
          position: absolute;
          bottom: 32px;
          left: 32px;
          right: 32px;
          z-index: 3;
          display: flex;
          flex-direction: column;
          gap: 8px;
          opacity: 0;
          pointer-events: none;
          transform: translateY(15px);
          transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: opacity, transform;
        }

        .accordion-card.active .card-info {
          opacity: 1;
          pointer-events: auto;
          transform: translateY(0);
          transition-delay: 0.3s;
        }

        .accordion-card.active:hover .card-info {
          transform: translateY(-4px);
        }

        .card-date-label {
          font-family: var(--font-display);
          font-size: 13px;
          font-weight: 700;
          color: var(--accent-color);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .card-info h4 {
          font-size: 24px;
          font-weight: 700;
          color: #ffffff;
          margin: 0;
          line-height: 1.3;
        }

        .card-loc {
          font-size: 14.5px;
          color: rgba(255, 255, 255, 0.8);
          margin: 0;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .card-preview-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(13, 46, 34, 0.03);
          opacity: 1;
          pointer-events: auto;
          transition: opacity 0.5s ease;
        }

        .accordion-card.active .card-preview-overlay {
          opacity: 0;
          pointer-events: none;
        }

        .card-preview-num {
          font-family: var(--font-display);
          font-size: 32px;
          font-weight: 800;
          color: rgba(13, 46, 34, 0.1);
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          .accordion-wrapper {
            flex-direction: column;
            height: auto;
            gap: 16px;
          }
          .accordion-card {
            width: 100%;
            flex: 0 0 100px;
            height: 100px;
          }
          .accordion-card.active {
            flex: 0 0 280px;
            min-width: 100%;
            height: 280px;
          }
          .card-info h4 {
            font-size: 18px;
          }
          .card-preview-overlay {
            justify-content: flex-start;
            padding-left: 24px;
          }
        }
      `}</style>
    </div>
  );
}
