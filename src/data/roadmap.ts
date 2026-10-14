export type RoadmapStatus =
  'proposed' | 'planned' | 'in-development' | 'testing' | 'released';
export type RoadmapItem = {
  id: string;
  title: string;
  status: RoadmapStatus;
  description: string;
  source?: string;
};
// Curate roadmap items from verified project evidence; do not infer completion from intentions.
export const roadmap: RoadmapItem[] = [];
