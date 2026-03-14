export interface Era {
  id: string;
  nameKo: string;
  nameEn: string;
  period: string;
  emoji: string;
  description: string;
  promptTemplate: string;
  accentColor: string;
}

export interface GenerateRequest {
  image?: string;
  keyword?: string;
  eraId: string;
}

export interface GenerateResponse {
  success: boolean;
  image?: string;
  error?: string;
}
