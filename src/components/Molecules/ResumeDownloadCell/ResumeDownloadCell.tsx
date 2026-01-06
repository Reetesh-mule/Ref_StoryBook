import React from 'react';
import Button from '../../Atoms/Button/Button';

export interface ResumeDownloadCellProps {
  /** Resume URL */
  url: string;

  /** Button label */
  label?: string;

  /** Disable button */
  disabled?: boolean;

  /** Where to open the link */
  target?: '_blank' | '_self';
}

const ResumeDownloadCell: React.FC<ResumeDownloadCellProps> = ({
  url,
  label = 'Download',
  disabled = false,
  target = '_blank',
}) => {
  if (!url) return null;

  const handleDownload = () => {
    window.open(
      url,
      target,
      target === '_blank' ? 'noopener,noreferrer' : undefined
    );
  };

  return (
    <Button
      label={label}
      onClick={handleDownload}
      disabled={disabled}
      sx={{
        backgroundColor: '#50a7ff',
        color: '#fff',
        hoverBg: '#155a9c',
        hoverColor: '#fff',
        textTransform: 'none',
        fontSize: '0.9rem',
        px: 2,
        py: 0.5,
      }}
      aria-label={`${label} resume`}
    />
  );
};

export default ResumeDownloadCell;
