export const courseCalendar = {
  startDate: '2026-08-18',
  endDate: '2026-12-08',
  meetingDays: ['Tuesday', 'Thursday'],
  holidays: [
    { date: '2026-10-06', title: 'Fall Break' },
    { date: '2026-11-26', title: 'Thanksgiving Break' },
  ],
  // Meeting days with no class that should not appear on the schedule at all (e.g. reading week).
  skipDates: ['2026-12-03'],
  finalExam: { dateLabel: 'Tue, Dec 8', topicSlug: 'final-exam' },
};
