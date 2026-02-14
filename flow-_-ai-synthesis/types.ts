
export type ToneType = 'professional' | 'casual' | 'enthusiastic';
export type LengthType = 'short' | 'medium' | 'long';

export interface TransformationOptions {
  tone: ToneType;
  length: LengthType;
  includeEmojis: boolean;
  includeHashtags: boolean;
  platforms: string[];
}

export interface TransformationResult {
  twitter: string;
  linkedin: string;
  youtube: string;
  instagram: string;
  email: string;
}

export interface PlatformConfig {
  id: string;
  label: string;
  icon: string;
  color: string;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  blogContent: string;
  results: TransformationResult;
  options: TransformationOptions;
}
