import { Component, type ErrorInfo, type ReactNode } from "react";

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("PetNamesLanding crashed", error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#f8f7f3] px-6 text-center font-['Roboto_Slab'] text-[#3b3532]">
          <div className="max-w-xl">
            <h1 className="text-[32px] font-semibold text-[#3b3532] sm:text-[40px]">
              Something went wrong
            </h1>
            <p className="mt-4 text-[18px] leading-8 text-[#6a615b]">
              The pet names experience hit an unexpected error. Please reload
              the page and try again.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-8 rounded-[2px] border border-[#ee2b2b] bg-[#ee2b2b] px-5 py-2.5 text-[14px] font-medium text-white transition-opacity duration-200 hover:opacity-90"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
