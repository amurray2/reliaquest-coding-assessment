import React from 'react';
import { createUseStyles } from 'react-jss';

interface LoadingIconProps {
    height?: string;
}

interface useStyleProps {
    height: string;
}

export const LoadingIcon = ({height = '100vh' }: LoadingIconProps) => {
  // allow developers to pass height of LoadingIcon
  const classes = useStyles({ theme: { height } });

  return (
    <div className={classes.loadingIcon}>
      <div className={classes.loader} />
    </div>
  );
};

const useStyles = createUseStyles((props: useStyleProps) => ({
  loadingIcon: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: props.height
  },
  loader: {
    border: '16px solid #f3f3f3',
    borderTop: '16px solid #3498db',
    borderRadius: '50%',
    width: '120px',
    height: '120px',
    animation: '$spin 2s linear infinite',
  },
  '@keyframes spin': {
    '0%': {
      transform: 'rotate(0deg)',
    },
    '100%': {
      transform: 'rotate(360deg)',
    },
  }
}));