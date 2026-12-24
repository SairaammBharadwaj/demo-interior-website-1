import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Could not render a studio section', error, info);
    this.props.onError?.();
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    if (this.props.onError) return null;
    return (
      <div role="alert" className="studio-container py-6">
        <p>This section couldn’t load.</p>
        <button className="studio-text-link" type="button" onClick={() => this.setState({ hasError: false })}>
          Try again
        </button>
      </div>
    );
  }
}
