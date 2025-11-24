import React, { useState, useMemo } from 'react';
import type { Member, AttendanceRecord } from '../types';

interface StatisticsModalProps {
    member: Member;
    attendance: AttendanceRecord;
    onClose: () => void;
}

const StatisticsModal: React.FC<StatisticsModalProps> = ({ member, attendance, onClose }) => {
    const [viewMode, setViewMode] = useState<'monthly' | 'yearly'>('monthly');
    const [currentDate, setCurrentDate] = useState(new Date());

    const memberAttendanceDates = useMemo(() => {
        const dates = new Set<string>();
        Object.entries(attendance).forEach(([date, memberIds]) => {
            // FIX: Add type guard to ensure memberIds is an array before calling .includes()
            if (Array.isArray(memberIds) && memberIds.includes(member.id)) {
                dates.add(date);
            }
        });
        return dates;
    }, [attendance, member.id]);

    const changeMonth = (delta: number) => {
        setCurrentDate(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(newDate.getMonth() + delta);
            return newDate;
        });
    };

    const changeYear = (delta: number) => {
        setCurrentDate(prev => {
            const newDate = new Date(prev);
            newDate.setFullYear(newDate.getFullYear() + delta);
            return newDate;
        });
    };

    const renderMonthlyView = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const firstDayOfMonth = new Date(year, month, 1);
        const lastDayOfMonth = new Date(year, month + 1, 0);
        const daysInMonth = lastDayOfMonth.getDate();
        const startDayOfWeek = firstDayOfMonth.getDay();

        const calendarDays = [];
        for (let i = 0; i < startDayOfWeek; i++) {
            calendarDays.push(<div key={`empty-${i}`} className="h-10"></div>);
        }

        let monthlyAttendanceCount = 0;
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const isAttended = memberAttendanceDates.has(dateStr);
            if (isAttended) monthlyAttendanceCount++;

            const isToday = new Date().toDateString() === new Date(year, month, day).toDateString();
            
            calendarDays.push(
                <div key={day} className={`h-10 flex items-center justify-center text-sm rounded-full
                    ${isAttended ? 'bg-green-500 text-white font-bold' : ''}
                    ${isToday && !isAttended ? 'ring-2 ring-blue-500' : ''}
                `}>
                    {day}
                </div>
            );
        }

        return (
            <div>
                 <div className="flex justify-between items-center mb-4">
                    <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-gray-200 transition-colors"><i className="fa-solid fa-chevron-left"></i></button>
                    <h4 className="text-lg font-bold">{year}년 {month + 1}월</h4>
                    <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-gray-200 transition-colors"><i className="fa-solid fa-chevron-right"></i></button>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center mb-2">
                    {['일', '월', '화', '수', '목', '금', '토'].map(d => <div key={d} className="font-semibold text-xs text-gray-500">{d}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-1 text-center">
                    {calendarDays}
                </div>
                 <div className="mt-6 text-center text-lg font-semibold text-gray-700">
                    이번 달 출석: <span className="text-green-600 font-bold">{monthlyAttendanceCount}회</span>
                </div>
            </div>
        );
    };

    const renderYearlyView = () => {
        const year = currentDate.getFullYear();
        const yearlyData = Array.from({ length: 12 }).map((_, i) => {
            const monthStr = String(i + 1).padStart(2, '0');
            const monthRegex = new RegExp(`^${year}-${monthStr}`);
            // FIX: Cast `date` to string to satisfy RegExp.test() parameter type.
            const count = Array.from(memberAttendanceDates).filter(date => monthRegex.test(date as string)).length;
            return { month: i + 1, count };
        });
        
        const totalYearlyCount = yearlyData.reduce((sum, data) => sum + data.count, 0);

        return (
            <div>
                 <div className="flex justify-between items-center mb-4">
                    <button onClick={() => changeYear(-1)} className="p-2 rounded-full hover:bg-gray-200 transition-colors"><i className="fa-solid fa-chevron-left"></i></button>
                    <h4 className="text-lg font-bold">{year}년</h4>
                    <button onClick={() => changeYear(1)} className="p-2 rounded-full hover:bg-gray-200 transition-colors"><i className="fa-solid fa-chevron-right"></i></button>
                </div>
                <ul className="space-y-2 max-h-60 overflow-y-auto pr-2">
                    {yearlyData.map(({ month, count }) => (
                         <li key={month} className={`flex justify-between items-center p-3 rounded-lg ${count > 0 ? 'bg-green-50' : 'bg-gray-50'}`}>
                            <span className="font-semibold text-gray-700">{month}월</span>
                            <span className={`font-bold ${count > 0 ? 'text-green-600' : 'text-gray-500'}`}>{count}회</span>
                        </li>
                    ))}
                </ul>
                <div className="mt-6 text-center text-lg font-semibold text-gray-700">
                    {year}년 총 출석: <span className="text-blue-600 font-bold">{totalYearlyCount}회</span>
                </div>
            </div>
        )
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-40 p-4" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-md p-6 relative" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600">
                    <i className="fa-solid fa-times text-2xl"></i>
                </button>
                <div className="text-center mb-6">
                    <img src={member.photo} alt={member.name} className="w-24 h-24 rounded-full object-cover mx-auto mb-3 border-4 border-gray-200" />
                    <h2 className="text-2xl font-bold text-gray-800">{member.name}님 출석 통계</h2>
                </div>
                
                <div className="mb-4 flex justify-center bg-gray-100 rounded-lg p-1">
                    <button 
                        onClick={() => setViewMode('monthly')}
                        className={`w-full py-2 px-4 rounded-md font-semibold transition-colors ${viewMode === 'monthly' ? 'bg-white shadow text-blue-600' : 'text-gray-600'}`}
                    >
                        월별
                    </button>
                    <button 
                        onClick={() => setViewMode('yearly')}
                        className={`w-full py-2 px-4 rounded-md font-semibold transition-colors ${viewMode === 'yearly' ? 'bg-white shadow text-blue-600' : 'text-gray-600'}`}
                    >
                        연간
                    </button>
                </div>
                
                <div>
                    {viewMode === 'monthly' ? renderMonthlyView() : renderYearlyView()}
                </div>
            </div>
        </div>
    );
};

export default StatisticsModal;
