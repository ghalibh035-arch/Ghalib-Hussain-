export enum TabId {
  HOME = 'HOME',
  PRODUCT_MGMT = 'PRODUCT_MGMT',
  PROJECT_FUNCTIONS = 'PROJECT_FUNCTIONS',
  ANALYZER = 'ANALYZER',
  ASK_AI = 'ASK_AI',
  SUMMARY = 'SUMMARY'
}

export enum ProjectType {
  IT = 'IT / Software',
  CONSTRUCTION = 'Construction / Infrastructure',
  PRODUCT_DEV = 'Physical Product Development',
  SERVICE = 'Service Implementation'
}

export enum ProductStage {
  INTRODUCTION = 'Introduction',
  GROWTH = 'Growth',
  MATURITY = 'Maturity',
  DECLINE = 'Decline / Retirement'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
