"use client";

import { Component, type ReactNode } from "react";
import { HeroStaticFallback } from "./hero-static-fallback";

type Props = {
  children: ReactNode;
};

type State = {
  failed: boolean;
};

export class ThreeErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.error("Hero WebGL scene failed; showing the static fallback.", error);
  }

  render() {
    if (this.state.failed) {
      return <HeroStaticFallback />;
    }

    return this.props.children;
  }
}
