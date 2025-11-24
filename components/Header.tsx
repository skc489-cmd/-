import React from 'react';

interface HeaderProps {
    centerName: string;
    onGoBack: () => void;
    totalMembers: number;
    attendedCount: number;
    selectedDate: string;
    onDateChange: (date: string) => void;
    searchTerm: string;
    onSearchChange: (term: string) => void;
}

const Header: React.FC<HeaderProps> = ({ centerName, onGoBack, totalMembers, attendedCount, selectedDate, onDateChange, searchTerm, onSearchChange }) => {
    return (
        <header className="bg-white shadow-md sticky top-0 z-10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={onGoBack} 
                            className="text-gray-600 hover:text-blue-600 transition-colors p-2 -ml-2 rounded-full" 
                            aria-label="Go back to center selection"
                        >
                            <i className="fa-solid fa-arrow-left text-2xl"></i>
                        </button>
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center md:text-left shrink-0">
                            {centerName}
                        </h1>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-4 flex-wrap justify-center">
                        <div className="relative">
                            <input 
                                type="date" 
                                value={selectedDate}
                                onChange={(e) => onDateChange(e.target.value)}
                                className="bg-gray-50 border border-gray-300 rounded-lg py-2 px-3 text-gray-700 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                                aria-label="Select date"
                            />
                        </div>
                        <div className="flex space-x-2 sm:space-x-4 text-center">
                            <div className="p-3 bg-gray-100 rounded-lg min-w-[70px] sm:min-w-[80px]">
                                <p className="text-xs sm:text-sm font-medium text-gray-500">총 회원</p>
                                <p className="text-xl sm:text-2xl font-bold text-blue-600">{totalMembers}</p>
                            </div>
                            <div className="p-3 bg-green-100 rounded-lg min-w-[70px] sm:min-w-[80px]">
                                <p className="text-xs sm:text-sm font-medium text-green-600">출석</p>
                                <p className="text-xl sm:text-2xl font-bold text-green-700">{attendedCount}</p>
                            </div>
                        </div>
                    </div>
                </div>
                 <div className="w-full">
                     <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i className="fa-solid fa-search text-gray-400"></i>
                        </div>
                        <input
                            type="search"
                            placeholder="회원 이름으로 검색..."
                            value={searchTerm}
                            onChange={(e) => onSearchChange(e.target.value)}
                            className="block w-full bg-gray-50 border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            aria-label="Search members"
                        />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;