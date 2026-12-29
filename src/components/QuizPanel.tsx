import React, { useState, useEffect } from 'react';
import { RotateCcw, Trophy } from 'lucide-react';
import type { Lesson } from '../types/lesson';
import { MathText } from './MathText';

interface Props {
  lesson: Lesson;
  savedAnswers: Record<string, number>;
  onSelectAnswer: (qId: string, optionIdx: number) => void;
  onResetQuiz: (lessonId: string) => void;
}

export const QuizPanel: React.FC<Props> = ({
  lesson,
  savedAnswers,
  onSelectAnswer,
  onResetQuiz,
}) => {
  const [localResetTick, setLocalResetTick] = useState(0);
  useEffect(() => {}, [localResetTick]);

  const answeredCount = lesson.quiz.filter((q) => savedAnswers[q.id] !== undefined).length;
  const correctCount = lesson.quiz.filter((q) => savedAnswers[q.id] === q.answerIndex).length;

  return (
    <div>
      <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Trophy size={22} color="var(--amber)" />
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.02rem' }}>
              隨堂統測檢核：{correctCount} / {lesson.quiz.length} 題答對
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-subtle)' }}>
              已作答 {answeredCount} / {lesson.quiz.length} 題（作答紀錄自動儲存）
            </div>
          </div>
        </div>
        <button
          className="btn"
          onClick={() => {
            onResetQuiz(lesson.id);
            setLocalResetTick((t) => t + 1);
          }}
        >
          <RotateCcw size={15} />
          重新測驗
        </button>
      </div>

      {lesson.quiz.map((q, idx) => {
        const picked = savedAnswers[q.id];
        return (
          <div key={q.id} className="card">
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-subtle)', marginBottom: 4 }}>
              第 {idx + 1} 題 {q.relatedConcept ? `· 對應觀念：${q.relatedConcept}` : ''}
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 10 }}>
              <MathText text={q.question} />
            </div>

            <div className="option-list">
              {q.options.map((opt, optIdx) => {
                let cls = 'option-btn';
                if (picked !== undefined) {
                  if (optIdx === q.answerIndex) cls += ' correct';
                  else if (optIdx === picked) cls += ' wrong';
                }
                return (
                  <button
                    key={optIdx}
                    className={cls}
                    onClick={() => onSelectAnswer(q.id, optIdx)}
                  >
                    <span className="mono" style={{ fontWeight: 700 }}>
                      {String.fromCharCode(65 + optIdx)}.
                    </span>
                    <MathText text={opt} />
                  </button>
                );
              })}
            </div>

            {picked !== undefined && (
              <div className="explain-box">
                <strong>{picked === q.answerIndex ? '✅ 正確！' : '❌ 再確認一下：'}</strong>{' '}
                <MathText text={q.explanation} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
