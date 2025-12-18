import React from "react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <div style={{ padding: "40px", backgroundColor: "#f7f7f7" }}>
      <h2>HR Dashboard</h2>
      {children}
    </div>
  );
};

export default DashboardLayout;
