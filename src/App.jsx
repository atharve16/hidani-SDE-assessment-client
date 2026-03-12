import { useState } from "react";
import UploadForm from "./components/UploadForm";
import ResultViewer from "./components/ResultViewer";
import HistoryViewer from "./components/HistoryViewer";

function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-100 to-blue-200 p-10">

      <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-xl p-8">

        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-8">
          Resume Job Matcher
        </h1>

        <UploadForm setResult={setResult} />

        {result && <ResultViewer result={result} />}

        <HistoryViewer />

      </div>

    </div>
  );
}

export default App;