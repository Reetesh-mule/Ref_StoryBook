import type { GridColDef, GridRowsProp, GridRowParams } from '@mui/x-data-grid';

export interface ReusableDataGridProps {
  rows: GridRowsProp;
  columns: GridColDef[];
  pageSize?: number;
  pageSizeOptions?: number[];
  loading?: boolean;
  testId?: string;
  autoHeight?: boolean;
  checkboxSelection?: boolean;
  onRowClick?: (params: GridRowParams) => void;
}
