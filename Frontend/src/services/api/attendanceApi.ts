import apiClient from "./apiClient";

export interface AttendanceRecord {
  id?: string;
  studentId: string;
  date: string;
  status: "Present" | "Absent" | "Late" | "Half Day";
  className?: string;
  remarks?: string;
}

export const attendanceApi = {
  async getByDate(date: string, className?: string): Promise<AttendanceRecord[]> {
    const response = await apiClient.get("/attendance", { params: { date, className } });
    return response.data.data;
  },

  async saveAttendance(date: string, records: { studentId: string; status: string; className?: string }[]): Promise<AttendanceRecord[]> {
    const response = await apiClient.post("/attendance", { date, records });
    return response.data.data;
  },

  async getUserAttendance(type: string, id: string | number, month?: string): Promise<AttendanceRecord[]> {
    const response = await apiClient.get(`/attendance/user/${type}/${id}`, { params: { month } });
    return response.data.data;
  },
};
