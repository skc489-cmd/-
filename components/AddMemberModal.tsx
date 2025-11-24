
import React, { useState, useCallback, useRef } from 'react';
import CameraView from './CameraView';

interface AddMemberModalProps {
    onClose: () => void;
    onAddMember: (name: string, photo: string) => boolean;
}

const AddMemberModal: React.FC<AddMemberModalProps> = ({ onClose, onAddMember }) => {
    const [name, setName] = useState('');
    const [photo, setPhoto] = useState<string | null>(null);
    const [showCamera, setShowCamera] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handlePhotoTaken = useCallback((imageSrc: string) => {
        setPhoto(imageSrc);
        setShowCamera(false);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim() && photo) {
            onAddMember(name, photo);
        } else {
            alert('이름과 사진을 모두 등록해주세요.');
        }
    };
    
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

    if (showCamera) {
        return <CameraView onPhotoTaken={handlePhotoTaken} onCancel={() => setShowCamera(false)} />;
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-30 p-4">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-md p-6 relative">
                <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600">
                    <i className="fa-solid fa-times text-2xl"></i>
                </button>
                <h2 className="text-2xl font-bold mb-6 text-gray-800">새 회원 등록</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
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
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">사진</label>
                        <div className="w-full h-48 border-2 border-dashed border-gray-300 rounded-md flex justify-center items-center bg-gray-50">
                            {photo ? (
                                <img src={photo} alt="회원 사진" className="w-full h-full object-cover rounded-md" />
                            ) : (
                                <div className="text-center text-gray-500">
                                    <i className="fa-solid fa-image text-4xl mb-2"></i>
                                    <p>사진을 등록해주세요</p>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="mb-6 grid grid-cols-2 gap-3">
                         <button type="button" onClick={() => setShowCamera(true)} className="w-full flex items-center justify-center bg-white border border-gray-300 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors">
                            <i className="fa-solid fa-camera mr-2"></i>
                            사진 촬영
                        </button>
                         <button type="button" onClick={triggerFileSelect} className="w-full flex items-center justify-center bg-white border border-gray-300 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors">
                             <i className="fa-solid fa-folder-open mr-2"></i>
                            파일 선택
                        </button>
                        <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                    </div>
                    <div className="flex items-center justify-end">
                        <button type="button" onClick={onClose} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-6 rounded-lg mr-2 transition-colors">
                            취소
                        </button>
                        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors disabled:bg-blue-300 disabled:cursor-not-allowed" disabled={!name.trim() || !photo}>
                            등록
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddMemberModal;
