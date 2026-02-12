import  { DataGrid} from '@mui/x-data-grid';
import { Box } from '@mui/material';
import type { ReusableDataGridProps } from './Table.types';
import { baseSx } from './Table.types';

const ReusableDataGrid = ({
  rows,
  columns,
  pageSize = 5,
  pageSizeOptions = [5, 10, 20],
  loading = false,
  testId = 'reusable-datagrid',
  autoHeight = true,
  checkboxSelection = false,
  onRowClick,
  tableStyle,
  headerStyle,
  bodyStyle,
}: ReusableDataGridProps) => {
  return (
    <Box pt={2} data-testid={testId}>
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        pagination
        autoHeight={autoHeight}
        checkboxSelection={checkboxSelection}
        onRowClick={onRowClick}
        initialState={{
          pagination: {
            paginationModel: { pageSize },
          },
        }}
        pageSizeOptions={pageSizeOptions}
        disableRowSelectionOnClick
        sx={{
          
          '& .MuiDataGrid-columnHeader': {
            fontWeight: 800,
            ...(baseSx as any)['& .MuiDataGrid-columnHeaders'],
            ...(headerStyle as object),
          },
          '& .MuiDataGrid-columnHeaderTitle': {
            fontWeight: 500,
            fontSize: '1.1rem',
             ...(headerStyle as object),
          },
          '& .MuiDataGrid-sortIcon': {
            color: '#757575',
          },
          '& .MuiDataGrid-row': {
             ...(bodyStyle as object),
          },
          '& .MuiDataGrid-iconButtonContainer .MuiIconButton-root:hover': {
            //backgroundColor: '#50a7ff',
          },
          '& .MuiDataGrid-iconButtonContainer .MuiIconButton-root.Mui-focusVisible': {
            // backgroundColor: '#155a9c',
          },
          ...(tableStyle as object),
        }}
      />
    </Box>
  );
};

export default ReusableDataGrid;
