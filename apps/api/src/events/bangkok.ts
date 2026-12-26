// ใช้หลัง DTO ตรวจ ISO แล้วเท่านั้น
const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok' });

export function sameBangkokDay(start: Date, end: Date) {
  return day.format(start) === day.format(end);
}
