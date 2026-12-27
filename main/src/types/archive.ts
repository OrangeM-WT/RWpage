export enum WorkType {
  Story = '스토리',
  Character = '캐릭터',
}

export enum WorkGenre {
  ModernYouthRomance = '현대 청춘 로맨스',
  ModernFantasy = '현대 판타지',
  SF = 'SF',
  HorrorComedy = '공포·코미디',
  RomanceFantasy = '로맨스 판타지',
  ModernRomance = '현대 로맨스',
  MysteryThriller = '미스터리·스릴러',
  FantasySciFi = '판타지·SF',
  SliceOfLife = '일상·단편',
}

export enum WorkStatus {
  Published = '공개 중',
  Ongoing = '업데이트 중',
  Upcoming = '준비 중',
}

export enum ArchiveViewMode {
  Gallery = 'gallery',
  Index = 'index',
}

export enum ArchiveSortOption {
  Featured = 'featured',
  Newest = 'newest',
  Title = 'title',
}

export enum RoadmapStage {
  Completed = '공개 완료',
  InProgress = '제작·집필 중',
  Planned = '기획 예정',
}

export interface CharacterSummary {
  name: string;
  role: string;
  quote?: string;
  traits?: string[];
  profile?: string;
}

export interface WorkItem {
  id: string;
  catalogNumber: string;
  type: WorkType;
  title: string;
  englishTitle?: string;
  tagline: string;
  genre: WorkGenre;
  year: number;
  status: WorkStatus;
  keywords: string[];
  synopsis: string;
  characters: CharacterSummary[];
  introPageUrl: string;
  chatUrl?: string;
  platformName?: string;
  coverImage: string;
  coverAspect?: 'portrait' | 'square';
  isFeatured: boolean;
  updatedAt: string;
}

export interface VideoItem {
  id: string;
  title: string;
  workTitle: string;
  category: string;
  duration: string;
  videoUrl: string;
  thumbnail: string;
  publishedAt: string;
}

export interface GalleryImageItem {
  id: string;
  title: string;
  workTitle: string;
  caption: string;
  imageUrl: string;
  coverAspect?: 'portrait' | 'square';
  year: number;
}

export interface RoadmapItem {
  id: string;
  quarter: string;
  title: string;
  genre: WorkGenre;
  summary: string;
  stage: RoadmapStage;
}

export interface CreatorProfile {
  archiveName: string;
  creatorName: string;
  handle: string;
  bio: string;
  aiChatProfileLabel: string;
  aiChatProfileUrl: string;
  youtubeLabel: string;
  youtubeUrl: string;
  postypeLabel: string;
  postypeUrl: string;
}

export interface ArchiveSnapshot {
  version: number;
  exportedAt: string;
  profile: CreatorProfile;
  works: WorkItem[];
  videos?: VideoItem[];
  galleryImages?: GalleryImageItem[];
  roadmap?: RoadmapItem[];
}
