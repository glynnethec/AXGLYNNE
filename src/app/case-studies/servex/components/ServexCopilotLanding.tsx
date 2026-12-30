'use client';

import React from 'react';
import Act1OriginsAndEvolution from './servex_landing/Act1OriginsAndEvolution';
import Act2AlysaMcpAndWorkspace from './servex_landing/Act2AlysaMcpAndWorkspace';
import Act3IngestionAndPricebook from './servex_landing/Act3IngestionAndPricebook';
import Act4LiveEditsAndDeliverables from './servex_landing/Act4LiveEditsAndDeliverables';

export default function ServexCopilotLanding() {
  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '0px',
        backgroundColor: '#050507',
        color: '#FFFFFF',
      }}
    >
      <style>{`
        .glynne-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 44px;
          align-items: center;
        }
        .glynne-grid-2-equal {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
        }
        .glynne-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }
        .glynne-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }
        .glynne-grid-2 > *,
        .glynne-grid-2-equal > *,
        .glynne-grid-3 > *,
        .glynne-grid-4 > * {
          min-width: 0;
        }
        @media (max-width: 1024px) {
          .glynne-grid-3,
          .glynne-grid-4 {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 860px) {
          .glynne-grid-2,
          .glynne-grid-2-equal,
          .glynne-grid-3,
          .glynne-grid-4 {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          .servex-orbital-wrapper {
            height: auto !important;
            flex-direction: column !important;
            gap: 12px !important;
            padding: 20px 0 !important;
          }
          .servex-orbital-wrapper svg {
            display: none !important;
          }
          .orbit-node-pill {
            position: static !important;
            transform: none !important;
          }
        }
      `}</style>

      <Act1OriginsAndEvolution />
      <Act2AlysaMcpAndWorkspace />
      <Act3IngestionAndPricebook />
      <Act4LiveEditsAndDeliverables />
    </div>
  );
}
