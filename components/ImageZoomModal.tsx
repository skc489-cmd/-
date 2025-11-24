import React from 'react';

interface ImageZoomModalProps {
    imageUrl: string;
    onClose: () => void;
}

const ImageZoomModal: React.FC<ImageZoomModalProps> = ({ imageUrl, onClose }) => {
    return (
        <div 
            className="fixed inset-0 flex justify-center items-center z-50 p-4 animate-fade-in-backdrop"
            onClick={onClose}
        >
            <style>{`
                @keyframes fadeInBackdrop {
                    from { background-color: rgba(0,0,0,0); }
                    to { background-color: rgba(0,0,0,0.75); }
                }
                @keyframes scaleUp {
                    from { transform: scale(0.95); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                .animate-fade-in-backdrop {
                    animation: fadeInBackdrop 0.3s ease-out forwards;
                }
                .animate-scale-up {
                    animation: scaleUp 0.3s ease-out forwards;
                }
            `}</style>
            <div 
                className="relative max-w-4xl max-h-full animate-scale-up"
                onClick={(e) => e.stopPropagation()}
            >
                <img src={imageUrl} alt="Zoomed view" className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl" />
                <button 
                    onClick={onClose} 
                    className="absolute -top-4 -right-4 bg-white rounded-full h-10 w-10 flex items-center justify-center text-gray-800 hover:bg-gray-200 transition-colors shadow-lg"
                    aria-label="Close"
                >
                    <i className="fa-solid fa-times text-xl"></i>
                </button>
            </div>
        </div>
    );
};

export default ImageZoomModal;