import Attendance from "../models/Attendance.js";

class AttendanceService {
  async getByDate(date, className) {
    const filter = { date };
    if (className) {
      filter.className = className;
    }

    const records = await Attendance.find(filter)
      .populate("studentId", "name roll photo className")
      .lean({ virtuals: true });

    return records.map((item) => ({
      ...item,
      id: item._id.toString(),
      studentId: item.studentId?._id?.toString() || item.studentId,
      teacherId: item.teacherId?._id?.toString() || item.teacherId,
      userId: item.userId?._id?.toString() || item.userId,
    }));
  }

  async getByUserAndMonth(type, id, month) {
    const start = `${month}-01`;
    const end = `${month}-31`; // Rough end, MongoDB date string comparison works

    const filter = {
      date: { $gte: start, $lte: end }
    };

    if (type === "student") filter.studentId = id;
    else if (type === "teacher") filter.teacherId = id;
    else filter.userId = id;

    const records = await Attendance.find(filter).lean();
    return records.map(r => ({
      ...r,
      id: r._id.toString()
    }));
  }

  async saveBatch(date, records, userId) {
    if (!date) {
      throw new Error("Date is required to save attendance");
    }

    const bulkOps = records.map((item) => ({
      updateOne: {
        filter: { studentId: item.studentId, date },
        update: {
          $set: {
            studentId: item.studentId,
            date,
            status: item.status || "Present",
            className: item.className || "",
            remarks: item.remarks || "",
            createdBy: userId,
          },
        },
        upsert: true,
      },
    }));

    if (bulkOps.length > 0) {
      await Attendance.bulkWrite(bulkOps);
    }

    return this.getByDate(date);
  }
}

export default new AttendanceService();
