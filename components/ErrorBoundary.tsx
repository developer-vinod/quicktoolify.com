'use client';
import { Component, ReactNode } from 'react';

export default class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: false }; // don't show error UI — just recover silently
  }
  componentDidCatch() {
    // swallow — ad script DOM errors should not crash the page
  }
  render() {
    return this.props.children;
  }
}
