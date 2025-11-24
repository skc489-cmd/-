import React from 'react';
import type { Member } from '../types';

interface MemberCardProps {
    member: Member;
    isPresent: boolean;
    onToggleAttendance: (id: string) => void;
    onEdit: (member: Member) => void;
    onDelete: (member: Member) => void;
    onPhotoClick: (photo: string) => void;
    onShowStats: (member: Member) => void;
}

const MemberCard: React.FC<MemberCardProps> = ({ member, isPresent, onToggleAttendance, onEdit, onDelete, onPhotoClick, onShowStats }) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-3 flex items-center transition-all duration-300">
            <img 
                src={member.photo} 
                alt={member.name} 
                className="w-14 h-14 rounded-full object-cover object-center mr-4 flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() => onPhotoClick(member.photo)}
            />
            
            <div className="flex-grow min-w-0">
                <h3 
                    className="font-bold text-lg text-gray-800 truncate cursor-pointer hover:text-blue-600 transition-colors"
                    onClick={() => onShowStats(member)}
                    title={`${member.name} 출석 통계 보기`}
                >
                    {member.name}
                </h3>
            </div>
            
            <div className="ml-auto flex items-center space-x-2 sm:space-x-3 flex-shrink-0">
                 <button
                    onClick={() => onToggleAttendance(member.id)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                        isPresent
                            ? 'bg-green-500 text-white focus:ring-green-400'
                            : 'bg-gray-200 text-gray-600 hover:bg-gray-300 focus:ring-gray-400'
                    }`}
                    aria-label={isPresent ? `${member.name}님 출석 취소` : `${member.name}님 출석 처리`}
                >
                    {isPresent ? (
                        <i className="fa-solid fa-check text-xl"></i>
                    ) : (
                        <span className="font-bold text-sm">출석</span>
                    )}
                </button>
                <button 
                    onClick={() => onEdit(member)} 
                    className="p-2 h-9 w-9 flex items-center justify-center rounded-md text-gray-600 hover:bg-gray-200 hover:text-gray-800 transition-colors"
                    aria-label={`${member.name} 정보 수정`}
                >
                    <i className="fa-solid fa-pencil"></i>
                </button>
                <button 
                    onClick={() => onDelete(member)} 
                    className="p-2 h-9 w-9 flex items-center justify-center rounded-md text-red-500 hover:bg-red-100 hover:text-red-700 transition-colors"
                    aria-label={`${member.name} 삭제`}
                >
                    <i className="fa-solid fa-trash-can"></i>
                </button>
            </div>
        </div>
    );
};

export default MemberCard;