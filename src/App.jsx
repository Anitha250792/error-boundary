import Counter from "./Counter";
import ErrorBoundary from "./ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <Counter />
      </div>
    </ErrorBoundary>
  );
}

export default App;
