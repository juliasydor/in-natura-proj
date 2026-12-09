"use client";

import { Component, type ReactNode } from "react";

type Props = { onError: () => void; children: ReactNode };

/** Isola falhas de uma peça opcional: some a peça, a página continua. */
export class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
