import { Component } from 'react';

import { ErrorFallback } from './ErrorFallback';

import type { ErrorBoundaryProps, ErrorBoundaryState } from '@/shared/types/errorBoundary';

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    // Обновляем состояние, чтобы показать запасной UI
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    // Прокидываем к консоль ошибку и инфу об ошибке
    console.error('ErrorBoundary caught an error', error, errorInfo);
  }

  handleReload = () => {
    // Перезагрузка страницы при клике на кнопку
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      // Если передан кастомный fallback через пропсы то показываем его
      // иначе отображаем дефолтный ErrorFallback
      return this.props.fallback ? this.props.fallback : <ErrorFallback onReload={this.handleReload} />;
    }

    return this.props.children;
  }
}
