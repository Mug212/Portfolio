import { Component, type ReactNode } from "react";

/** Renders nothing instead of crashing the page when a decorative child fails (for example, no WebGL). */
class SafeBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("Decorative background disabled:", error);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default SafeBoundary;
