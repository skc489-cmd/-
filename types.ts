export interface Member {
  id: string;
  name: string;
  photo: string; // base64 data URL
}

export type AttendanceRecord = Record<string, string[]>; // Key: YYYY-MM-DD, Value: array of member IDs
