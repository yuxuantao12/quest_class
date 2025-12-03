export enum PromptComplexity {
  SIMPLE = 'Simple',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced'
}

export enum OutputFormat {
  MARKDOWN = 'Markdown',
  JSON = 'JSON',
  PLAIN_TEXT = 'Plain Text'
}

export interface PromptConfig {
  taskDescription: string;
  role: string;
  targetAudience: string;
  techStack: string;
  complexity: PromptComplexity;
  includeTesting: boolean;
  includeErrorHandling: boolean;
  includeDocumentation: boolean;
}

export interface GeneratedPromptResult {
  content: string;
  timestamp: number;
}
