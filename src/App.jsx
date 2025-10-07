import "./App.css";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-lg max-w-md w-full p-8">
        <h1 className="text-2xl font-bold mb-4">Vite+ React + Tailwind</h1>
        <p className="mb-6 text-gray-600">
          Your Tailwind is working — use{" "}
          <code className="bg-gray-100 px-1 rounded">className</code> in React.
        </p>
        <button className="btn bg-blue-600 border-gray-600 rounded-md p-2 text-white hover:bg-blue-700">
          Click me
        </button>
      </div>
    </div>
  );
}

export default App;
