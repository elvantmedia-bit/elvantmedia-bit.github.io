import { Component, type ErrorInfo, type ReactNode } from 'react'

type CanvasGuardProps = {
  children: ReactNode
  fallback?: ReactNode
}

type CanvasGuardState = {
  failed: boolean
}

export class CanvasGuard extends Component<CanvasGuardProps, CanvasGuardState> {
  state: CanvasGuardState = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn('3D scene unavailable', error, info.componentStack)
  }

  render() {
    if (this.state.failed) return this.props.fallback ?? null
    return this.props.children
  }
}
