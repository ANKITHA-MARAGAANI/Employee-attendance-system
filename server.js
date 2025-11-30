import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:3001", credentials: true }));

// Sample employees and attendance
const employees = [
  { id: 1, name: "Ankitha", department: "IT" },
  { id: 2, name: "Rahul", department: "HR" },
  { id: 3, name: "Priya", department: "Finance" },
];

const attendanceRecords = [
  { employeeId: 1, date: "2025-11-30", status: "Present" },
  { employeeId: 2, date: "2025-11-30", status: "Late" },
  { employeeId: 3, date: "2025-11-30", status: "Absent" },
  { employeeId: 1, date: "2025-11-29", status: "Present" },
  { employeeId: 2, date: "2025-11-29", status: "Present" },
];

// All employees with their attendance
app.get("/api/attendance/all", (req, res) => {
  const data = employees.map((emp) => {
    const empAttendance = attendanceRecords.filter(
      (rec) => rec.employeeId === emp.id
    );
    return { ...emp, attendance: empAttendance };
  });
  res.json(data);
});

// Summary for manager dashboard
app.get("/api/attendance/summary", (req, res) => {
  const summary = { present: 0, absent: 0, late: 0 };
  attendanceRecords.forEach((rec) => {
    if (rec.status === "Present") summary.present++;
    else if (rec.status === "Absent") summary.absent++;
    else if (rec.status === "Late") summary.late++;
  });
  res.json(summary);
});

app.listen(5000, () => console.log("Server running on port 5000"));
