
import React from 'react';

interface AddMemberButtonProps {
    onClick: () => void;
}

const AddMemberButton: React.FC<AddMemberButtonProps> = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center transition-transform transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-blue-300 z-20"
            aria-label="Add new member"
        >
            <i className="fa-solid fa-plus text-3xl sm:text-4xl"></i>
        </button>
    );
};

export default AddMemberButton;
