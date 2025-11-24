import React, { useState, useEffect, useMemo, useCallback } from 'react';
import type { Member, AttendanceRecord } from './types';
import Header from './components/Header';
import MemberList from './components/MemberList';
import AddMemberButton from './components/AddMemberButton';
import AddMemberModal from './components/AddMemberModal';
import EditMemberModal from './components/EditMemberModal';
import ConfirmModal from './components/ConfirmModal';
import ImageZoomModal from './components/ImageZoomModal';
import CenterSelector from './components/CenterSelector';
import StatisticsModal from './components/StatisticsModal';

const getTodayString = () => new Date().toISOString().split('T')[0];

// New data structures to support editable center names
interface Center {
    id: string;
    name: string;
}
interface CenterData {
    members: Member[];
    attendance: AttendanceRecord;
}
interface AppData {
    centers: Center[];
    centerData: Record<string, CenterData>;
}

const defaultAppData: AppData = {
    centers: [
        { id: 'center1', name: '제1 경로당' },
        { id: 'center2', name: '제2 경로당' },
        { id: 'center3', name: '제3 경로당' },
    ],
    centerData: {
        center1: { members: [], attendance: {} },
        center2: { members: [], attendance: {} },
        center3: { members: [], attendance: {} },
    }
};

const App: React.FC = () => {
    const [selectedCenter, setSelectedCenter] = useState<string | null>(null);
    const [appData, setAppData] = useState<AppData>(defaultAppData);
    const [isLoaded, setIsLoaded] = useState(false);

    const [selectedDate, setSelectedDate] = useState<string>(getTodayString());
    const [isAddModalOpen, setAddModalOpen] = useState(false);
    const [isEditModalOpen, setEditModalOpen] = useState(false);
    const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);
    const [selectedMember, setSelectedMember] = useState<Member | null>(null);
    const [memberToDelete, setMemberToDelete] = useState<Member | null>(null);
    const [zoomedImage, setZoomedImage] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statsMember, setStatsMember] = useState<Member | null>(null);

    useEffect(() => {
        try {
            const storedDataString = localStorage.getItem('seniorCenterData');
            
            if (storedDataString) {
                const storedData = JSON.parse(storedDataString);
                // New format check
                if (storedData.centers && storedData.centerData) {
                    setAppData(storedData);
                } else {
                    // Old format (AllData) migration
                    const newStructure: AppData = {
                        centers: defaultAppData.centers,
                        centerData: storedData,
                    };
                    setAppData(newStructure);
                    localStorage.setItem('seniorCenterData', JSON.stringify(newStructure));
                }
            } else {
                // Even older format migration
                const oldMembers = localStorage.getItem('seniorCenterMembers');
                const oldAttendance = localStorage.getItem('seniorCenterAttendance');
                if (oldMembers) {
                    const parsedOldMembers = JSON.parse(oldMembers).map((member: any) => {
                        const { isPresent, ...rest } = member;
                        return rest;
                    });
                    
                    const oldAllData: Record<string, CenterData> = {
                        center1: {
                            members: parsedOldMembers,
                            attendance: oldAttendance ? JSON.parse(oldAttendance) : {}
                        },
                        center2: { members: [], attendance: {} },
                        center3: { members: [], attendance: {} }
                    };
                    
                    const newStructure: AppData = {
                        centers: defaultAppData.centers,
                        centerData: oldAllData
                    };

                    setAppData(newStructure);
                    localStorage.setItem('seniorCenterData', JSON.stringify(newStructure));
                    localStorage.removeItem('seniorCenterMembers');
                    localStorage.removeItem('seniorCenterAttendance');
                } else {
                     setAppData(defaultAppData);
                }
            }
        } catch (error) {
            console.error("Failed to load or migrate data from localStorage", error);
            setAppData(defaultAppData);
        } finally {
            setIsLoaded(true);
        }
    }, []);

    useEffect(() => {
        if (isLoaded) {
            try {
                localStorage.setItem('seniorCenterData', JSON.stringify(appData));
            } catch (error) {
                console.error("Failed to save data to localStorage", error);
            }
        }
    }, [appData, isLoaded]);

    const { members, attendance } = useMemo(() => {
        if (!selectedCenter || !appData.centerData[selectedCenter]) {
            return { members: [], attendance: {} };
        }
        return appData.centerData[selectedCenter];
    }, [appData, selectedCenter]);

    const setCenterMembers = useCallback((updater: (prevMembers: Member[]) => Member[]) => {
        if (!selectedCenter) return;
        setAppData(prevAppData => {
            const currentMembers = prevAppData.centerData[selectedCenter]?.members || [];
            const newMembers = updater(currentMembers);
            return {
                ...prevAppData,
                centerData: {
                    ...prevAppData.centerData,
                    [selectedCenter]: {
                        ...(prevAppData.centerData[selectedCenter] || { members: [], attendance: {} }),
                        members: newMembers,
                    },
                }
            };
        });
    }, [selectedCenter]);

    const setCenterAttendance = useCallback((updater: (prevAttendance: AttendanceRecord) => AttendanceRecord) => {
        if (!selectedCenter) return;
        setAppData(prevAppData => {
            const currentAttendance = prevAppData.centerData[selectedCenter]?.attendance || {};
            const newAttendance = updater(currentAttendance);
            return {
                ...prevAppData,
                centerData: {
                    ...prevAppData.centerData,
                    [selectedCenter]: {
                        ...(prevAppData.centerData[selectedCenter] || { members: [], attendance: {} }),
                        attendance: newAttendance,
                    },
                }
            };
        });
    }, [selectedCenter]);
    
    const handleUpdateCenterName = useCallback((id: string, newName: string) => {
        const trimmedName = newName.trim();
        if (!trimmedName) {
            alert("경로당 이름은 비워둘 수 없습니다.");
            return;
        }
        setAppData(prevData => ({
            ...prevData,
            centers: prevData.centers.map(center =>
                center.id === id ? { ...center, name: trimmedName } : center
            )
        }));
    }, []);

    const filteredMembers = useMemo(() => {
        const lowercasedTerm = searchTerm.toLowerCase();
        if (!lowercasedTerm) {
            return members;
        }
        return members.filter(member => 
            member.name.toLowerCase().includes(lowercasedTerm)
        );
    }, [members, searchTerm]);

    const attendedCount = useMemo(() => {
        return attendance[selectedDate]?.length || 0;
    }, [attendance, selectedDate]);
    const totalMembers = useMemo(() => members.length, [members]);

    const handleAddMember = (name: string, photo: string): boolean => {
        const trimmedName = name.trim();
        if (members.some(member => member.name.toLowerCase() === trimmedName.toLowerCase())) {
            alert("이미 등록된 이름입니다.");
            return false;
        }
        const newMember: Member = {
            id: Date.now().toString(),
            name: trimmedName,
            photo,
        };
        setCenterMembers(prevMembers => [...prevMembers, newMember]);
        setAddModalOpen(false);
        return true;
    };
    
    const handleUpdateMember = (id: string, newName: string, newPhoto: string): boolean => {
        const trimmedName = newName.trim();
        if (members.some(member => member.id !== id && member.name.toLowerCase() === trimmedName.toLowerCase())) {
            alert("이미 등록된 이름입니다.");
            return false;
        }
        setCenterMembers(prevMembers =>
            prevMembers.map(member =>
                member.id === id ? { ...member, name: trimmedName, photo: newPhoto } : member
            )
        );
        setEditModalOpen(false);
        setSelectedMember(null);
        return true;
    };

    const confirmDeleteMember = useCallback(() => {
        if (memberToDelete) {
            setCenterMembers(prevMembers => prevMembers.filter(member => member.id !== memberToDelete.id));
            setCenterAttendance(prevAttendance => {
                const newAttendance: AttendanceRecord = {};
                Object.keys(prevAttendance).forEach(date => {
                    newAttendance[date] = prevAttendance[date].filter(id => id !== memberToDelete.id);
                });
                return newAttendance;
            });
            setConfirmModalOpen(false);
            setMemberToDelete(null);
        }
    }, [memberToDelete, setCenterMembers, setCenterAttendance]);

    const handleToggleAttendance = useCallback((memberId: string) => {
        setCenterAttendance(prev => {
            const newAttendance = { ...prev };
            const attendanceForDate = newAttendance[selectedDate] || [];
            if (attendanceForDate.includes(memberId)) {
                newAttendance[selectedDate] = attendanceForDate.filter(id => id !== memberId);
            } else {
                newAttendance[selectedDate] = [...attendanceForDate, memberId];
            }
            return newAttendance;
        });
    }, [selectedDate, setCenterAttendance]);
    
    const openEditModal = useCallback((member: Member) => {
        setSelectedMember(member);
        setEditModalOpen(true);
    }, []);

    const openConfirmModal = useCallback((member: Member) => {
        setMemberToDelete(member);
        setConfirmModalOpen(true);
    }, []);
    
    const openStatsModal = useCallback((member: Member) => {
        setStatsMember(member);
    }, []);

    const handlePhotoClick = useCallback((photoUrl: string) => {
        setZoomedImage(photoUrl);
    }, []);
    
    const presentMemberIds = useMemo(() => attendance[selectedDate] || [], [attendance, selectedDate]);

    if (!selectedCenter) {
        return <CenterSelector 
            centers={appData.centers} 
            onSelectCenter={setSelectedCenter}
            onUpdateCenterName={handleUpdateCenterName}
        />;
    }

    const currentCenterName = appData.centers.find(c => c.id === selectedCenter)?.name || '경로당';

    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header 
                centerName={currentCenterName}
                onGoBack={() => setSelectedCenter(null)}
                totalMembers={totalMembers} 
                attendedCount={attendedCount}
                selectedDate={selectedDate}
                onDateChange={setSelectedDate}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
            />
            <main className="flex-grow p-4 sm:p-6 lg:p-8">
                <MemberList 
                    members={filteredMembers} 
                    presentMemberIds={presentMemberIds}
                    onToggleAttendance={handleToggleAttendance}
                    onEdit={openEditModal}
                    onDelete={openConfirmModal}
                    onPhotoClick={handlePhotoClick}
                    onShowStats={openStatsModal}
                    searchTerm={searchTerm}
                />
            </main>
            <AddMemberButton onClick={() => setAddModalOpen(true)} />
            
            {isAddModalOpen && (
                <AddMemberModal 
                    onClose={() => setAddModalOpen(false)}
                    onAddMember={handleAddMember}
                />
            )}

            {isEditModalOpen && selectedMember && (
                <EditMemberModal
                    member={selectedMember}
                    onClose={() => { setEditModalOpen(false); setSelectedMember(null); }}
                    onUpdateMember={handleUpdateMember}
                />
            )}
            
            {isConfirmModalOpen && memberToDelete && (
                <ConfirmModal
                    title="회원 삭제"
                    message={`'${memberToDelete.name}' 님을 정말로 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.`}
                    onConfirm={confirmDeleteMember}
                    onCancel={() => { setConfirmModalOpen(false); setMemberToDelete(null); }}
                />
            )}

            {zoomedImage && (
                <ImageZoomModal 
                    imageUrl={zoomedImage}
                    onClose={() => setZoomedImage(null)}
                />
            )}

            {statsMember && (
                <StatisticsModal
                    member={statsMember}
                    attendance={attendance}
                    onClose={() => setStatsMember(null)}
                />
            )}
        </div>
    );
};

export default App;