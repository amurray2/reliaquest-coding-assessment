import React from 'react';
import { createUseStyles } from 'react-jss';

export const NotFoundPage = () => {
  const classes = useStyles();

  return (
    <div className={classes.container}>
      <h1 className={classes.errorText}>404 Error: Page Not Found</h1>
      <p className={classes.errorMessage}>
        The page you are looking for does not exist. Please check the URL and try again.
      </p>
    </div>
  );
};


const useStyles = createUseStyles({
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#f0f0f0',
  },
  errorText: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '20px',
  },
  errorMessage: {
    fontSize: '18px',
    color: '#666',
  },
});