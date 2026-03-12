function ResultViewer({ result }) {

  return (
    <div className="mt-10">

      <h3 className="text-xl font-bold text-indigo-600 mb-4">
        Matching Result
      </h3>

      <div className="bg-gray-900 text-green-400 p-6 rounded-lg overflow-auto text-sm">

        <pre>
          {JSON.stringify(result, null, 2)}
        </pre>

      </div>

    </div>
  );
}

export default ResultViewer;