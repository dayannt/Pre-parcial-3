export interface Incident {
  id: number;
  title: string;
  description: string;
  category: string;
  priority: string;
  status: string;
}

export interface Filters {
  category: string;
  priority: string;
  status: string;
}
