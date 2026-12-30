import type { Lesson } from '../types/lesson';
import { LESSONS_1208 } from './lessons1208';
import { LESSONS_PART_1 } from './lessonsPart1';
import { LESSONS_PART_2 } from './lessonsPart2';
import { LESSONS_1229 } from './lessons1229';

export const LESSONS: Lesson[] = [
  ...LESSONS_1208,
  ...LESSONS_PART_1,
  ...LESSONS_PART_2,
  ...LESSONS_1229,
];
