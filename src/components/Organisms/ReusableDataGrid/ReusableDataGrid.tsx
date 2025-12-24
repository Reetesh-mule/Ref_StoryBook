import { DataGrid } from '@mui/x-data-grid';
import type { ReusableDataGridProps } from './ReusableDataGrid.types';

const ReusableDataGrid = ({
  rows,
  columns,
  pageSize = 5,
  pageSizeOptions = [5, 10],
  loading = false,
  testId = 'reusable-datagrid',
}: ReusableDataGridProps) => {
  return (
    <div style={{ paddingTop: '20px' }} data-testid={testId}>
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        pagination
        initialState={{
          pagination: {
            paginationModel: { pageSize },
          },
        }}
        pageSizeOptions={pageSizeOptions}
        disableRowSelectionOnClick
        sx={{
  
  '& .MuiDataGrid-columnHeader': {
    backgroundColor: '#50a7ff',
    color: '#000',
    fontWeight: 800,
  },
  '& .MuiDataGrid-columnHeaderTitle': {
    fontWeight: 500,
    fontSize: '1.1rem',
  },
  '& .MuiDataGrid-sortIcon': {
    color: '#757575',
  },
  '& .MuiDataGrid-iconButtonContainer .MuiIconButton-root:hover': {
    backgroundColor: '#50a7ff',
  },
  '& .MuiDataGrid-iconButtonContainer .MuiIconButton-root.Mui-focusVisible': {
    backgroundColor: '#155a9c',
  },
}}
      />
    </div>
  );
};

export default ReusableDataGrid;
