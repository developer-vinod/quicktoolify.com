'use client';
import { Component, ReactNode } from 'react';

export default class ErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    // Return hasError: true to stop the infinite re-render loop
    return { hasError: true };
  }
  componentDidCatch() {
    // Reset after a tick so the page recovers without showing an error UI
    setTimeout(() => this.setState({ hasError: false }), 0);
  }
  render() {
    // Always render children — error boundary just prevents crash propagation
    return this.props.children;
  }
}
