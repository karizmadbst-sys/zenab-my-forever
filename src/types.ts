export type ChapterId =
  | 'cover'
  | 'castle'
  | 'princess'
  | 'rose'
  | 'letter'
  | 'birthday'
  | 'forever';

export type ImageResolution = '1K' | '2K' | '4K';
export type ImageAspectRatio = '16:9' | '3:4' | '1:1' | '9:16';
export type VideoAspectRatio = '16:9' | '9:16';

export interface ChapterMeta {
  id: ChapterId;
  roman: string;
  navLabel: string;
  chapterTitle: string;
  arabicTitle: string;
  subtitle: string;
}

export interface KeepsakeItem {
  id: string;
  kind: 'image' | 'video';
  title: string;
  prompt: string;
  url: string;
  aspectRatio: string;
  meta: string;
  createdAt: number;
}
