import { useState } from "react";
import axios from "axios";

function UploadForm({ setResult }) {
  const [resume, setResume] = useState(null);

  const [jobDescriptions, setJobDescriptions] = useState([""]);

  const addJD = () => {
    setJobDescriptions([...jobDescriptions, ""]);
  };

  const removeJD = (index) => {
    const updated = jobDescriptions.filter((_, i) => i !== index);
    setJobDescriptions(updated);
  };

  const updateJD = (index, value) => {
    const updated = [...jobDescriptions];
    updated[index] = value;
    setJobDescriptions(updated);
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("resume", resume);

    const combinedJD = jobDescriptions.join("\n\n");

    formData.append("jobDescriptions", combinedJD);

    try {
      const response = await axios.post(
        "https://hidani-sde-assessment-server.onrender.com/api/match",
        formData,
      );

      setResult(response.data);
    } catch (error) {
      console.error("API ERROR:", error.response?.data || error);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <label className="block font-semibold mb-2">Upload Resume (PDF)</label>

        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setResume(e.target.files[0])}
          className="border p-2 rounded w-full"
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Job Descriptions</h3>

        {jobDescriptions.map((jd, index) => (
          <div key={index} className="mb-4">
            <textarea
              rows="6"
              value={jd}
              onChange={(e) => updateJD(index, e.target.value)}
              className="w-full border rounded p-3 focus:ring-2 focus:ring-indigo-400"
              placeholder={`Job Description ${index + 1}`}
            />

            {jobDescriptions.length > 1 && (
              <button
                onClick={() => removeJD(index)}
                className="text-red-500 text-sm mt-1"
              >
                Remove
              </button>
            )}
          </div>
        ))}

        <button
          onClick={addJD}
          className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded mt-2"
        >
          + Add Another Job Description
        </button>
      </div>

      <button
        onClick={handleSubmit}
        className="w-full mt-8 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg text-lg font-semibold"
      >
        Match Jobs
      </button>
    </div>
  );
}

export default UploadForm;
