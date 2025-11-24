import React, { useState, useRef, useEffect } from 'react';

interface Center {
    id: string;
    name: string;
}

interface CenterSelectorProps {
    centers: Center[];
    onSelectCenter: (id: string) => void;
    onUpdateCenterName: (id: string, name: string) => void;
}

const CenterSelector: React.FC<CenterSelectorProps> = ({ centers, onSelectCenter, onUpdateCenterName }) => {
    const [editingCenterId, setEditingCenterId] = useState<string | null>(null);
    const [newName, setNewName] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);
    
    useEffect(() => {
        if (editingCenterId && inputRef.current) {
            inputRef.current.focus();
            inputRef.current.select();
        }
    }, [editingCenterId]);

    const handleEditClick = (center: Center) => {
        setEditingCenterId(center.id);
        setNewName(center.name);
    };
    
    const handleSaveClick = () => {
        if (!editingCenterId || !newName.trim()) return;
        onUpdateCenterName(editingCenterId, newName);
        setEditingCenterId(null);
    };

    const handleCancelClick = () => {
        setEditingCenterId(null);
    };
    
    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            handleSaveClick();
        } else if (event.key === 'Escape') {
            handleCancelClick();
        }
    };
    
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
            <div className="text-center mb-10">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
                    <i className="fa-solid fa-users mr-3 text-blue-600"></i>
                    경로당 출석부
                </h1>
                <p className="text-gray-500 mt-2">관리할 경로당을 선택하거나 이름을 수정하세요.</p>
            </div>
            <div className="w-full max-w-sm space-y-4">
                {centers.map(center => (
                    <div key={center.id} className="w-full">
                        {editingCenterId === center.id ? (
                            <div className="w-full bg-white text-blue-600 font-bold text-xl py-5 px-4 rounded-lg shadow-lg ring-2 ring-blue-500 flex items-center gap-2">
                                <i className="fa-solid fa-building-user"></i>
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={newName}
                                    onChange={(e) => setNewName(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    className="flex-grow bg-blue-50 rounded px-2 py-1 focus:outline-none w-full min-w-0"
                                    aria-label="새 경로당 이름"
                                />
                                <button onClick={handleSaveClick} className="p-2 text-green-600 hover:bg-green-100 rounded-full" aria-label="이름 저장">
                                    <i className="fa-solid fa-check text-xl"></i>
                                </button>
                                <button onClick={handleCancelClick} className="p-2 text-gray-500 hover:bg-gray-100 rounded-full" aria-label="수정 취소">
                                    <i className="fa-solid fa-times text-xl"></i>
                                </button>
                            </div>
                        ) : (
                            <div className="w-full flex items-center gap-2">
                                <button
                                    onClick={() => onSelectCenter(center.id)}
                                    disabled={!!editingCenterId}
                                    className="flex-grow bg-white text-blue-600 font-bold text-xl py-6 px-4 rounded-lg shadow-md hover:shadow-xl hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center disabled:opacity-50 disabled:transform-none disabled:hover:shadow-md disabled:cursor-not-allowed"
                                >
                                    <i className="fa-solid fa-building-user mr-4"></i>
                                    {center.name}
                                </button>
                                <button
                                    onClick={() => handleEditClick(center)}
                                    disabled={!!editingCenterId}
                                    className="flex-shrink-0 bg-white p-4 h-[76px] w-[60px] flex items-center justify-center rounded-lg shadow-md text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                    aria-label={`${center.name} 이름 수정`}
                                >
                                    <i className="fa-solid fa-pencil text-xl"></i>
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CenterSelector;