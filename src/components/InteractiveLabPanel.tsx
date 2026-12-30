import React, { useState, useEffect } from 'react';
import type { Lesson } from '../types/lesson';
import {
  LAB_CATALOG,
  Wave3DLab,
  Bjt3DLab,
  RainbowMorphLab,
  WorldMorphLab,
  BridgeTheveninLab,
  CmosStudioLab,
  ScopeSimLab,
  PhasorRlcLab,
  type LabId,
} from './Labs3DAndMorph';

type ActiveLabView = LabId | 'overview';

function resolveDefaultLab(lesson: Lesson): LabId {
  const tool = lesson.interactiveToolId;
  if (
    tool === 'wave-3d' ||
    tool === 'bjt-3d' ||
    tool === 'rainbow-morph' ||
    tool === 'world-morph' ||
    tool === 'bridge-thevenin' ||
    tool === 'cmos-studio' ||
    tool === 'scope-sim' ||
    tool === 'phasor-rlc'
  ) {
    return tool;
  }

  if (tool === 'cmos-gate-lab') return 'cmos-studio';
  if (tool === 'ac-rms-lab') return 'wave-3d';
  if (tool === 'bjt-zener-lab') return 'bjt-3d';

  if (lesson.slug.includes('1229_basic')) return 'phasor-rlc';
  if (lesson.slug.includes('1221_basic1')) return 'bridge-thevenin';
  if (lesson.slug.includes('1222_basic2')) return 'rainbow-morph';
  if (lesson.slug.includes('1221_basic2')) return 'wave-3d';
  if (lesson.subject === 'electronics') return 'bjt-3d';

  return 'bridge-thevenin';
}

export const InteractiveLabPanel: React.FC<{ lesson: Lesson }> = ({ lesson }) => {
  const defaultLab = resolveDefaultLab(lesson);
  const [activeView, setActiveView] = useState<ActiveLabView>(defaultLab);

  useEffect(() => {
    setActiveView(resolveDefaultLab(lesson));
  }, [lesson.id]);

  const renderActiveLab = () => {
    switch (activeView) {
      case 'wave-3d':
        return <Wave3DLab />;
      case 'bjt-3d':
        return <Bjt3DLab />;
      case 'rainbow-morph':
        return <RainbowMorphLab />;
      case 'world-morph':
        return <WorldMorphLab />;
      case 'bridge-thevenin':
        return <BridgeTheveninLab />;
      case 'cmos-studio':
        return <CmosStudioLab />;
      case 'scope-sim':
        return <ScopeSimLab />;
      case 'phasor-rlc':
        return <PhasorRlcLab />;
      case 'overview':
        return (
          <div className="card">
            <h3 style={{ marginTop: 0, marginBottom: 6 }}>🧪 互動實驗室 Studio 2.0 總覽（{LAB_CATALOG.length} 大視覺化教具）</h3>
            <p style={{ marginTop: 0, marginBottom: 16, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              不用切課程也能隨時點開任何一台 3D 或變形實驗室！每台都內建「🎯 3 步操作指南」。
            </p>
            <div className="lab-overview-grid">
              {LAB_CATALOG.map((lab) => {
                const isRecommended = lab.id === defaultLab;
                return (
                  <button
                    key={lab.id}
                    className="lab-overview-card"
                    style={
                      isRecommended
                        ? { borderColor: 'var(--basic-primary)', background: 'var(--basic-soft)' }
                        : undefined
                    }
                    onClick={() => setActiveView(lab.id)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: '1.25rem' }}>{lab.emoji}</span>
                      <span className={`badge ${isRecommended ? 'badge-priority' : 'badge-date'}`}>
                        {isRecommended ? '🔥 本堂推薦' : lab.lessonTag}
                      </span>
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '0.96rem', color: 'var(--text)' }}>{lab.title}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                      {lab.description}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );
    }
  };

  return (
    <div>
      {/* Pill Switcher Bar */}
      <div className="lab-switcher-bar" role="tablist" aria-label="互動實驗室切換列">
        <button
          className={`lab-pill overview ${activeView === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveView('overview')}
        >
          🧪 實驗室總覽 ({LAB_CATALOG.length})
        </button>
        {LAB_CATALOG.map((lab) => (
          <button
            key={lab.id}
            className={`lab-pill ${activeView === lab.id ? 'active' : ''}`}
            onClick={() => setActiveView(lab.id)}
            title={lab.title}
          >
            <span>{lab.emoji}</span>
            <span>{lab.shortLabel}</span>
            {lab.id === defaultLab && activeView !== lab.id && (
              <span style={{ fontSize: '0.7rem', color: 'var(--amber)' }}>★</span>
            )}
          </button>
        ))}
      </div>

      {/* Active Visualizer */}
      {renderActiveLab()}
    </div>
  );
};
