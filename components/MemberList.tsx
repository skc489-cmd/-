import React from 'react';
import type { Member } from '../types';
import MemberCard from './MemberCard';

interface MemberListProps {
    members: Member[];
    presentMemberIds: string[];
    onToggleAttendance: (id: string) => void;
    onEdit: (member: Member) => void;
    onDelete: (member: Member) => void;
    onPhotoClick: (photo: string) => void;
    onShowStats: (member: Member) => void;
    searchTerm: string;
}

const MemberList: React.FC<MemberListProps> = ({ members, presentMemberIds, onToggleAttendance, onEdit, onDelete, onPhotoClick, onShowStats, searchTerm }) => {
    if (members.length === 0) {
        return (
            <div className="text-center py-20">
                 {searchTerm ? (
                    <>
                        <i className="fa-solid fa-magnifying-glass text-6xl text-gray-300 mb-4"></i>
                        <h2 className="text-2xl font-semibold text-gray-500">검색 결과가 없습니다.</h2>
                        <p className="text-gray-400 mt-2">'{searchTerm}'(으)로 검색된 회원이 없습니다.</p>
                    </>
                ) : (
                    <>
                        <i className="fa-solid fa-user-plus text-6xl text-gray-300 mb-4"></i>
                        <h2 className="text-2xl font-semibold text-gray-500">등록된 회원이 없습니다.</h2>
                        <p className="text-gray-400 mt-2">우측 하단의 '+' 버튼을 눌러 새 회원을 등록해주세요.</p>
                    </>
                )}
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {members.sort((a, b) => a.name.localeCompare(b.name)).map(member => (
                <MemberCard 
                    key={member.id} 
                    member={member} 
                    isPresent={presentMemberIds.includes(member.id)}
                    onToggleAttendance={onToggleAttendance}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onPhotoClick={onPhotoClick}
                    onShowStats={onShowStats}
                />
            ))}
        </div>
    );
};

export default MemberList;