export interface ReplacedPart {
  id: string;
  component: string;
  quantity: number;
}

export interface MaintenanceRecord {
  id: string;
  machineId: string;
  date: string;
  type: 'preventiva' | 'corretiva';
  parts: ReplacedPart[];
  observations: string;
}
