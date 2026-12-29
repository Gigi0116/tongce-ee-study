import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, PlayCircle, Zap, CheckCircle2 } from 'lucide-react';
import type { Lesson } from '../types/lesson';
import { MathText } from './MathText';

interface Props {
  lesson: Lesson;
}

export const WorkedExamplesPanel: React.FC<Props> = ({ lesson }) => {
  // Track how many steps are revealed per example id
  const [revealedMap, setRevealedMap] = useState<Record<string, number>>({});
  const [showAnsMap, setShowAnsMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setRevealedMap({});
    setShowAnsMap({});
  }, [lesson.id]);

  const revealNext = (exId: string, total: number) => {
    setRevealedMap((prev) => {
      const cur = prev[exId] ?? 0;
      const next = Math.min(total, cur + 1);
      if (next === total) {
        setShowAnsMap((a) => ({ ...a, [exId]: true }));
      }
      return { ...prev, [exId]: next };
    });
  };

  const revealAll = (exId: string, total: number) => {
    setRevealedMap((prev) => ({ ...prev, [exId]: total }));
    setShowAnsMap((prev) => ({ ...prev, [exId]: true }));
  };

  const resetOne = (exId: string) => {
    setRevealedMap((prev) => ({ ...prev, [exId]: 0 }));
    setShowAnsMap((prev) => ({ ...prev, [exId]: false }));
  };

  return (
    <div>
      {lesson.examples.map((ex, idx) => {
        const revealed = revealedMap[ex.id] ?? 0;
        const showAns = !!showAnsMap[ex.id];
        const ytUrl = `https://www.youtube.com/watch?v=${lesson.videoId}&t=${ex.seconds}s`;

        return (
          <div key={ex.id} className="card">
            <div className="concept-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span className="badge badge-priority">{ex.difficulty}</span>
                <h3 style={{ margin: 0, fontSize: '1.12rem', fontWeight: 800 }}>
                  例題 {idx + 1}：{ex.title}
                </h3>
              </div>
              <a href={ytUrl} target="_blank" rel="noreferrer" className="ts-link">
                <PlayCircle size={15} />
                原題講解 {ex.timestamp}
              </a>
            </div>

            <div style={{ fontSize: '0.98rem', marginBottom: 12 }}>
              <MathText text={ex.problem} />
            </div>

            {ex.given.length > 0 && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
                {ex.given.map((g, gi) => (
                  <span key={gi} className="badge badge-date" style={{ fontSize: '0.78rem', padding: '4px 10px' }}>
                    <MathText text={g} />
                  </span>
                ))}
              </div>
            )}

            {/* Guided Step Reveal */}
            {ex.steps.map((st, sIdx) => {
              const isOpen = sIdx < revealed;
              return (
                <div key={sIdx} className="example-step">
                  <div className="example-step-head">
                    <span>
                      第 {sIdx + 1} 步思考引導：<MathText text={st.hint} />
                    </span>
                    {!isOpen && sIdx === revealed && (
                      <button
                        className="btn btn-primary"
                        style={{ padding: '5px 11px', fontSize: '0.8rem' }}
                        onClick={() => revealNext(ex.id, ex.steps.length)}
                      >
                        <Eye size={14} />
                        展開這一步
                      </button>
                    )}
                  </div>
                  {isOpen && (
                    <div className="example-derivation">
                      <MathText text={st.derivation} />
                    </div>
                  )}
                </div>
              );
            })}

            {showAns && (
              <div className="answer-banner">
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--green)' }}>
                  <CheckCircle2 size={17} />
                  最終答案：<MathText text={ex.finalAnswer} />
                </div>
                {ex.shortcut && (
                  <div style={{ marginTop: 8, fontWeight: 500, fontSize: '0.9rem', color: 'var(--text)' }}>
                    <Zap size={14} style={{ display: 'inline', verticalAlign: '-2px', color: 'var(--amber)' }} />{' '}
                    <strong>統測速解／檢查心法：</strong>
                    <MathText text={ex.shortcut} />
                  </div>
                )}
              </div>
            )}

            <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
              {revealed < ex.steps.length && (
                <>
                  <button
                    className="btn btn-primary"
                    onClick={() => revealNext(ex.id, ex.steps.length)}
                  >
                    <Eye size={15} />
                    提示下一步（{revealed}/{ex.steps.length}）
                  </button>
                  <button className="btn" onClick={() => revealAll(ex.id, ex.steps.length)}>
                    一次展開完整詳解
                  </button>
                </>
              )}
              {revealed > 0 && (
                <button className="btn" onClick={() => resetOne(ex.id)}>
                  <EyeOff size={15} />
                  重新遮住練習
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
