import React from "react";
import "./Interview.css";

export interface JobRole {
  jobId: number;
  title: string;
  description: string;
}

interface InterviewProps {
  roles: JobRole[];
}

const Interview: React.FC<InterviewProps> = ({ roles }) => {
  return (
    <div className="interview-container">
      <h1 className="interview-title">Select a Job Role</h1>
      <p className="interview-subtitle">
        Choose a role to get tailored interview questions and start your mock interview.
      </p>

      <div className="job-grid">
        {roles.map((role) => (
          <div key={role.jobId} className="job-card">
            <p className="job-id">Job ID: {role.jobId}</p>
            <h3 className="job-title">{role.title}</h3>
            <p className="job-desc">
              {role.description} <span className="read-more">Read More</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Interview;
