import { useState } from 'react';
import { MONTH_LABELS, DAY_LABELS, getDaysInMonth, getFirstDayOfMonth } from '@/lib/schedule';

export default function Timetable({ timetable, onChange }) {
  const currentYear = new Date().getFullYear();
  const [selectedDate, setSelectedDate] = useState(null);

  const handleDayClick = (year, month, day) => {
    const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    setSelectedDate(dateKey);
  };

  const handleSaveNote = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const note = formData.get('note');
    onChange((prev) => ({
      ...prev,
      [selectedDate]: note
    }));
    setSelectedDate(null);
  };

  const getNote = (dateKey) => timetable[dateKey] || '';

  return (
    <section className="schedule-panel is-active">
      <div className="panel-toolbar">
        <h2>Yearly Calendar {currentYear}</h2>
        <p className="panel-hint">Click any day to add a note or schedule</p>
      </div>

      <div className="calendar-year-grid">
        {MONTH_LABELS.map((monthName, m) => {
          const daysInMonth = getDaysInMonth(currentYear, m);
          const firstDay = getFirstDayOfMonth(currentYear, m);
          
          const blanks = Array.from({ length: firstDay }, (_, i) => i);
          const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

          return (
            <div key={monthName} className="calendar-month glass-card">
              <h3 className="calendar-month-name">{monthName}</h3>
              <div className="calendar-weekdays">
                {DAY_LABELS.map(day => (
                  <span key={day}>{day}</span>
                ))}
              </div>
              <div className="calendar-days">
                {blanks.map(b => (
                  <div key={`blank-${b}`} className="calendar-day empty"></div>
                ))}
                {days.map(d => {
                  const dateKey = `${currentYear}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                  const hasNote = !!timetable[dateKey];
                  return (
                    <button 
                      key={d} 
                      type="button"
                      className={`calendar-day ${hasNote ? 'has-note' : ''}`}
                      onClick={() => handleDayClick(currentYear, m, d)}
                      title={hasNote ? timetable[dateKey] : 'Add note'}
                    >
                      {d}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {selectedDate && (
        <div className="calendar-modal-overlay" onClick={() => setSelectedDate(null)}>
          <div className="calendar-modal glass-card" onClick={e => e.stopPropagation()}>
            <div className="calendar-modal-header">
              <h3>Schedule for {selectedDate}</h3>
              <button type="button" onClick={() => setSelectedDate(null)}>×</button>
            </div>
            <form onSubmit={handleSaveNote} className="calendar-modal-form">
              <textarea 
                name="note" 
                defaultValue={getNote(selectedDate)}
                placeholder="Write your notes, events, or timetable here..."
                autoFocus
              ></textarea>
              <div className="calendar-modal-actions">
                <button type="button" className="button button-secondary btn-sm" onClick={() => setSelectedDate(null)}>Cancel</button>
                <button type="submit" className="button button-primary btn-sm">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
