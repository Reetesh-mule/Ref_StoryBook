import type { GridColDef, GridRowsProp, GridRowParams } from '@mui/x-data-grid';
import type { SxProps, Theme } from '@mui/material';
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

  tableStyle?: SxProps<Theme>;
  headerStyle?: SxProps<Theme>;
  bodyStyle?: SxProps<Theme>;
}

export const baseSx: SxProps<Theme> = {
  '& .MuiDataGrid-columnHeaders': {
    backgroundColor: '#50a7ff',
  },
  '& .MuiDataGrid-columnHeaderTitle': {
    fontWeight: 600,
  },
  '& .MuiDataGrid-row:hover': {
    backgroundColor: '#f5faff',
  },
};

