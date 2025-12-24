import { Button } from '@mui/material';

export interface ResumeDownloadCellProps {
  url?: string;
  disabled?: boolean;
}

const ResumeDownloadCell = ({
  url,
  disabled = false,
}: ResumeDownloadCellProps) => {
  if (!url) return null;

  return (
    <Button
      size="small"
      variant="outlined"
      component="a"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      disabled={disabled}
    >
      Download
    </Button>
  );
};

export default ResumeDownloadCell;
