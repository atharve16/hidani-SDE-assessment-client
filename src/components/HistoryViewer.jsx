import { useEffect, useState } from "react";
import axios from "axios";

function HistoryViewer() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    try {
      const res = await axios.get("https://hidani-sde-assessment-server.onrender.com/api/history");

      setHistory(res.data);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  if (loading) {
    return <p className="mt-10 text-gray-500">Loading history...</p>;
  }

  return (
    <div className="mt-14">
      <h2 className="text-2xl font-bold text-indigo-600 mb-6">
        JD Matching History
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {history.map((item) => (
          <div
            key={item._id}
            className="border rounded-lg p-6 shadow-sm bg-gray-50"
          >
            <div className="flex justify-between mb-2">
              <h3 className="font-bold text-lg">{item.name}</h3>

              <span className="text-sm text-gray-500">
                {new Date(item.createdAt).toLocaleString()}
              </span>
            </div>

            <p className="text-sm mb-2">
              <span className="font-semibold">Salary Expectation:</span>{" "}
              {item.salary}
            </p>

            <p className="text-sm mb-3">
              <span className="font-semibold">Experience:</span>{" "}
              {item.yearOfExperience} year
            </p>

            <div className="mb-3">
              <p className="font-semibold text-sm mb-1">Resume Skills</p>

              <div className="flex flex-wrap gap-2">
                {item.resumeSkills.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="font-semibold text-sm mb-1">Matching Jobs</p>

              {item.matchingJobs.map((job, i) => (
                <div
                  key={i}
                  className="flex justify-between text-sm bg-white p-2 rounded border mb-1"
                >
                  <span>{job.jobId}</span>

                  <span className="font-semibold text-green-600">
                    {job.matchingScore}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HistoryViewer;
