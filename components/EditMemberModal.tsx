
import React, { useState, useCallback, useRef } from 'react';
import type { Member } from '../types';
import CameraView from './CameraView';

interface EditMemberModalProps {
    member: Member;
    onClose: () => void;
    onUpdateMember: (id: string, newName: string, newPhoto: string) => boolean;
}

const EditMemberModal: React.FC<EditMemberModalProps> = ({ member, onClose, onUpdateMember }) => {
    const [name, setName] = useState(member.name);
    const [photo, setPhoto] = useState(member.photo);
    const [showCamera, setShowCamera] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handlePhotoTaken = useCallback((imageSrc: string) => {
        setPhoto(imageSrc);
        setShowCamera(false);
    }, []);
    
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhoto(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const triggerFileSelect = () => fileInputRef.current?.click();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim()) {
            onUpdateMember(member.id, name, photo);
        }
    };

    if (showCamera) {
        return <CameraView onPhotoTaken={handlePhotoTaken} onCancel={() => setShowCamera(false)} />;
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-30 p-4">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-md p-6 relative">
                <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600">
                    <i className="fa-solid fa-times text-2xl"></i>
                </button>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">회원 정보 수정</h2>
                
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2">사진</label>
                    <div className="flex justify-center">
                        <div className="relative w-32 h-32">
                            <img src={photo} alt={name} className="w-full h-full rounded-full object-cover border-4 border-gray-200" />
                        </div>
                    </div>
                </div>
                 <div className="mb-6 grid grid-cols-2 gap-3">
                    <button type="button" onClick={() => setShowCamera(true)} className="w-full flex items-center justify-center bg-white border border-gray-300 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors">
                        <i className="fa-solid fa-camera mr-2"></i>
                        다시 찍기
                    </button>
                    <button type="button" onClick={triggerFileSelect} className="w-full flex items-center justify-center bg-white border border-gray-300 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors">
                        <i className="fa-solid fa-folder-open mr-2"></i>
                        파일 선택
                    </button>
                    <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-6">
                        <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">이름</label>
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 bg-white leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div className="flex items-center justify-end">
                        <button type="button" onClick={onClose} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-6 rounded-lg mr-2 transition-colors">
                            취소
                        </button>
                        <button 
                            type="submit" 
                            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors disabled:bg-blue-300" 
                            disabled={!name.trim() || (name.trim() === member.name && photo === member.photo)}
                        >
                            저장
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditMemberModal;
