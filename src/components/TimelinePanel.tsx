import React from 'react';
import { PlayCircle } from 'lucide-react';
import type { Lesson, TimelineItem } from '../types/lesson';
import { MathText } from './MathText';

const TAG_LABEL: Record<TimelineItem['tag'], { text: string; cls: string }> = {
  core: { text: '核心觀念', cls: 'badge-basic' },
  formula: { text: '必背公式', cls: 'badge-elec' },
  example: { text: '課堂例題', cls: 'badge-priority' },
  exam_tip: { text: '統測重點', cls: 'badge-priority' },
  review: { text: '複習整理', cls: 'badge-date' },
};

export const TimelinePanel: React.FC<{ lesson: Lesson }> = ({ lesson }) => {
  return (
    <div className="timeline-list">
      {lesson.timeline.map((item, idx) => {
        const meta = TAG_LABEL[item.tag];
        const ytUrl = `https://www.youtube.com/watch?v=${lesson.videoId}&t=${item.seconds}s`;
        return (
          <div key={idx} className="timeline-item">
            <div className="timeline-time">{item.time}</div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 3 }}>
                <span className={`badge ${meta.cls}`}>{meta.text}</span>
                <strong style={{ fontSize: '0.96rem' }}>{item.title}</strong>
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                <MathText text={item.summary} />
              </div>
            </div>
            <a href={ytUrl} target="_blank" rel="noreferrer" className="ts-link">
              <PlayCircle size={15} />
              直達這段
            </a>
          </div>
        );
      })}
    </div>
  );
};
