import React from "react";

function JobDetails({ job, goBack, goEditJob }) {
  // Function to trigger the print dialog
  const printJobDetails = () => {
    const printWindow = window.open('', '', 'width=600,height=400');
    printWindow.document.write(`
      <html>
        <head>
          <title>Print Job Details</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              margin: 20px;
            }
            h2 {
              color: #1976d2;
            }
            p {
              font-size: 16px;
            }
            strong {
              color: #1976d2;
            }
            .button-container {
              margin-top: 20px;
              display: flex;
              justify-content: space-between;
              gap: 10px;
            }
            button {
              background-color: #1976d2;
              color: white;
              padding: 10px 15px;
              border: none;
              border-radius: 6px;
              cursor: pointer;
              width: 48%; /* Make the buttons 48% width to fit side by side */
            }
            button:hover {
              background-color: #1565c0;
            }
            /* Print-specific styles */
            @media print {
              body {
                font-size: 12px;
                margin: 0;
                padding: 20px;
              }
              h2 {
                font-size: 24px;
                text-align: center;
              }
              .button-container {
                display: none; /* Hide buttons in print view */
              }
              button {
                width: 100%; /* Make the buttons full width in print */
                margin-top: 10px; /* Add margin between buttons in print view */
              }
            }
          </style>
        </head>
        <body>
          <h2>Job Details - ${job.job_id}</h2>
          <p><strong>Job Name:</strong> ${job.title}</p>
          <p><strong>Department:</strong> ${job.department}</p>
          <p><strong>Worker:</strong> ${job.worker ? job.worker.name : "Not assigned"}</p>
          <p><strong>Priority:</strong> ${job.priority}</p>
          <p><strong>Status:</strong> ${job.status}</p>
          <p><strong>Start Time:</strong> ${new Date(job.start_time).toLocaleString()}</p>
          <p><strong>End Time:</strong> ${new Date(job.end_time).toLocaleString()}</p>
          
          <!-- Button Container in Print Window -->
          <div class="button-container">
            <button onclick="window.print()">Print</button>
            <button onclick="window.close()">Close</button>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="job-details-container">
      <h2>Job Details - {job.job_id}</h2>
      <p><strong>Job Name:</strong> {job.title}</p>
      <p><strong>Department:</strong> {job.department}</p>
      <p><strong>Worker:</strong> {job.worker ? job.worker.name : "Not assigned"}</p>
      <p><strong>Priority:</strong> {job.priority}</p>
      <p><strong>Status:</strong> {job.status}</p>
      <p><strong>Start Time:</strong> {new Date(job.start_time).toLocaleString()}</p>
      <p><strong>End Time:</strong> {new Date(job.end_time).toLocaleString()}</p>

      {/* Button Container for Proper Alignment */}
      <div className="button-container">
        <button onClick={() => goEditJob(job)}>Edit Job</button>
        <button onClick={goBack}>Back to Dashboard</button>
        <button onClick={printJobDetails}>Print Job Details</button>
      </div>
    </div>
  );
}

export default JobDetails;
