import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  AlertTriangle,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import type { Lesson } from '../types/lesson';
import { MathText, FormulaBlock } from './MathText';
import { ConceptDiagram } from './ConceptDiagram';

interface Props {
  lesson: Lesson;
  masteredSteps: string[];
  onToggleMastered: (stepId: string) => void;
  onGoToExamples: () => void;
}

export const GuidedConceptViewer: React.FC<Props> = ({
  lesson,
  masteredSteps,
  onToggleMastered,
  onGoToExamples,
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);

  useEffect(() => {
    setStepIdx(0);
    setSelectedChoice(null);
  }, [lesson.id]);

  useEffect(() => {
    setSelectedChoice(null);
  }, [stepIdx]);

  const step = lesson.concepts[stepIdx];
  if (!step) return null;

  const isMastered = masteredSteps.includes(step.id);
  const ytUrl = `https://www.youtube.com/watch?v=${lesson.videoId}&t=${step.seconds}s`;

  const handleNext = () => {
    if (!isMastered) {
      onToggleMastered(step.id);
    }
    if (stepIdx < lesson.concepts.length - 1) {
      setStepIdx((i) => i + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onGoToExamples();
    }
  };

  return (
    <div>
      {/* Step Pills */}
      <div className="step-pills">
        {lesson.concepts.map((c, idx) => {
          const done = masteredSteps.includes(c.id);
          return (
            <button
              key={c.id}
              className={`step-pill ${idx === stepIdx ? 'active' : ''} ${done ? 'done' : ''}`}
              onClick={() => setStepIdx(idx)}
            >
              {done ? <CheckCircle2 size={14} /> : <span>{idx + 1}</span>}
              <span>{c.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Guided Card */}
      <div className="card">
        <div className="concept-header">
          <div>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-subtle)' }}>
              步驟 {stepIdx + 1} / {lesson.concepts.length}
            </span>
            <h2 className="concept-title">{step.title}</h2>
          </div>
          <a href={ytUrl} target="_blank" rel="noreferrer" className="ts-link">
            <PlayCircle size={15} />
            跳至影片 {step.timestamp}
          </a>
        </div>

        {/* Intuition */}
        <div className="intuition-box">
          <div className="intuition-label">
            <Lightbulb size={15} />
            白話直覺先懂這件事
          </div>
          <MathText text={step.intuition} />
        </div>

        {/* Detailed points */}
        <ul className="detail-list">
          {step.details.map((d, i) => (
            <li key={i}>
              <MathText text={d} />
            </li>
          ))}
        </ul>

        {/* Visual Circuit & Waveform Diagram */}
        <ConceptDiagram conceptId={step.id} />

        {/* Formulas */}
        {step.formulas && step.formulas.length > 0 && (
          <div className="formula-grid">
            {step.formulas.map((f, i) => (
              <div key={i} className="formula-card">
                <div className="formula-label">{f.label}</div>
                <FormulaBlock latex={f.latex} />
                {f.note && (
                  <div className="formula-note">
                    <MathText text={f.note} />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Teacher tip */}
        {step.teacherTip && (
          <div className="tip-box">
            <div className="tip-label">
              <AlertTriangle size={15} />
              老師口訣 ＆ 統測避坑提醒
            </div>
            <MathText text={step.teacherTip} />
          </div>
        )}

        {/* Micro check */}
        {step.checkQuestion && (
          <div className="check-box">
            <div style={{ fontWeight: 800, fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <Sparkles size={15} color="var(--basic-primary)" />
              即時微檢核（確定這一步真的懂了！）
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 600 }}>
              <MathText text={step.checkQuestion.question} />
            </div>
            <div className="option-list">
              {step.checkQuestion.options.map((opt, idx) => {
                const isSelected = selectedChoice === idx;
                const isCorrect = idx === step.checkQuestion!.answerIndex;
                let cls = 'option-btn';
                if (selectedChoice !== null) {
                  if (isCorrect) cls += ' correct';
                  else if (isSelected) cls += ' wrong';
                }
                return (
                  <button
                    key={idx}
                    className={cls}
                    onClick={() => setSelectedChoice(idx)}
                  >
                    <span className="mono" style={{ fontWeight: 700 }}>
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <MathText text={opt} />
                  </button>
                );
              })}
            </div>
            {selectedChoice !== null && (
              <div className="explain-box">
                <strong>
                  {selectedChoice === step.checkQuestion.answerIndex ? '✅ 答對了！' : '💡 解析：'}
                </strong>{' '}
                <MathText text={step.checkQuestion.explanation} />
              </div>
            )}
          </div>
        )}

        {/* Step Navigation Footer */}
        <div className="step-footer">
          <button
            className="btn"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
          >
            <ChevronLeft size={16} />
            上一步
          </button>

          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className="btn"
              onClick={() => onToggleMastered(step.id)}
              style={isMastered ? { borderColor: 'var(--green)', color: 'var(--green)' } : undefined}
            >
              <CheckCircle2 size={16} />
              {isMastered ? '已標記學會' : '標記已學會'}
            </button>

            <button className="btn btn-primary" onClick={handleNext}>
              {stepIdx < lesson.concepts.length - 1 ? (
                <>
                  我懂了，下一步
                  <ChevronRight size={16} />
                </>
              ) : (
                <>
                  進入課堂例題引導
                  <ChevronRight size={16} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
