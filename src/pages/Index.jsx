import { useState, useEffect } from "react";
import AttendanceCard from "@/components/AttendanceCard.jsx";
import AttendanceHistory from "@/components/AttendanceHistory.jsx";
import StatusCard from "@/components/StatusCard.jsx";

const Index = () => {
  const [records, setRecords] = useState([]);

  // Load records from localStorage on mount
  useEffect(() => {
    const savedRecords = localStorage.getItem('attendanceRecords');
    if (savedRecords) {
      const parsedRecords = JSON.parse(savedRecords).map((record) => ({
        ...record,
        timestamp: new Date(record.timestamp),
      }));
      setRecords(parsedRecords);
    }
  }, []);

  // Save records to localStorage whenever records change
  useEffect(() => {
    localStorage.setItem('attendanceRecords', JSON.stringify(records));
  }, [records]);

  const handleAttendanceRecord = (newRecord) => {
    setRecords(prev => [newRecord, ...prev]);
  };

  const lastRecord = records[0];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-primary text-primary-foreground p-4 shadow-medium">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold text-center">Employee Attendance System</h1>
          <p className="text-center text-primary-foreground/80 mt-1">
            Secure check-in with photo verification and location tracking
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Status Overview */}
        <StatusCard records={records} />
        
        {/* Attendance Action */}
        <AttendanceCard 
          onAttendanceRecord={handleAttendanceRecord}
          lastRecord={lastRecord}
        />
        
        {/* History */}
        <AttendanceHistory records={records} />
      </div>
    </div>
  );
};

export default Index;