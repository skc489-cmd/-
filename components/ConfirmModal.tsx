
import React from 'react';

interface ConfirmModalProps {
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({ title, message, onConfirm, onCancel }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-sm p-6 text-center">
                <div className="mb-4">
                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                        <i className="fa-solid fa-triangle-exclamation text-red-600 text-2xl"></i>
                    </div>
                </div>
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-2" id="modal-title">
                    {title}
                </h3>
                <div className="mb-6">
                    <p className="text-sm text-gray-500">
                        {message}
                    </p>
                </div>
                <div className="flex justify-center space-x-4">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:text-sm"
                    >
                        취소
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:text-sm"
                    >
                        삭제
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmModal;
