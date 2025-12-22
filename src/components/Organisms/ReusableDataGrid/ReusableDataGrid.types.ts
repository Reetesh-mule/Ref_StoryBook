import type { GridColDef, GridRowsProp } from '@mui/x-data-grid';

export interface ReusableDataGridProps {
  rows: GridRowsProp;
  columns: GridColDef[];
  pageSize?: number;
  pageSizeOptions?: number[];
  loading?: boolean;
  testId?: string;
}
