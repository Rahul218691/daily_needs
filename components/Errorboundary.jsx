import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  // Update state so the next render shows the fallback UI
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // You can log the error to a service like Sentry here
    console.error("Banking App Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return (
        <div style={styles.container}>
          <h2>🔒 Security Notice</h2>
          <p>Something went wrong while loading this section.</p>
          <button onClick={() => window.location.reload()} style={styles.button}>
            Refresh Secure Session
          </button>
        </div>
      );
    }

    return this.props.children; 
  }
}

const styles = {
  container: { padding: '20px', textAlign: 'center', border: '1px solid #ddd', borderRadius: '8px', margin: '20px' },
  button: { padding: '10px 20px', backgroundColor: '#004a99', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
};

export default ErrorBoundary;