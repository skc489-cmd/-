
import React, { useRef, useEffect, useCallback, useState } from 'react';

interface CameraViewProps {
    onPhotoTaken: (imageSrc: string) => void;
    onCancel: () => void;
}

const CameraView: React.FC<CameraViewProps> = ({ onPhotoTaken, onCancel }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [error, setError] = useState<string | null>(null);
    const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
    const [hasMultipleCameras, setHasMultipleCameras] = useState(false);
    const streamRef = useRef<MediaStream | null>(null);

    useEffect(() => {
        navigator.mediaDevices.enumerateDevices()
            .then(devices => {
                const videoInputs = devices.filter(device => device.kind === 'videoinput');
                setHasMultipleCameras(videoInputs.length > 1);
            })
            .catch(err => console.error("Could not enumerate devices: ", err));
    }, []);

    useEffect(() => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
        }

        const startCamera = async () => {
            try {
                const constraints: MediaStreamConstraints = {
                    video: {
                        facingMode: facingMode
                    }
                };
                const stream = await navigator.mediaDevices.getUserMedia(constraints);
                streamRef.current = stream;
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
                setError(null);
            } catch (err) {
                console.error("Error accessing camera: ", err);
                setError("카메라에 접근할 수 없습니다. 브라우저 설정을 확인해주세요.");
            }
        };

        startCamera();

        return () => {
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
            }
        };
    }, [facingMode]);

    const handleCapture = useCallback(() => {
        if (videoRef.current && canvasRef.current) {
            const context = canvasRef.current.getContext('2d');
            if (context) {
                const video = videoRef.current;
                canvasRef.current.width = video.videoWidth;
                canvasRef.current.height = video.videoHeight;
                
                if (facingMode === 'user') {
                    context.scale(-1, 1);
                    context.drawImage(video, -video.videoWidth, 0, video.videoWidth, video.videoHeight);
                } else {
                    context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
                }
                const dataUrl = canvasRef.current.toDataURL('image/jpeg');
                onPhotoTaken(dataUrl);
            }
        }
    }, [onPhotoTaken, facingMode]);

    const handleSwitchCamera = () => {
        setFacingMode(prevMode => (prevMode === 'user' ? 'environment' : 'user'));
    };

    return (
        <div className="fixed inset-0 bg-black z-40 flex flex-col justify-center items-center p-4">
            <div className="relative w-full max-w-2xl aspect-video bg-gray-900 rounded-lg overflow-hidden shadow-2xl">
                 {error ? (
                    <div className="w-full h-full flex flex-col justify-center items-center text-white p-4">
                        <i className="fa-solid fa-circle-exclamation text-4xl text-red-500 mb-4"></i>
                        <p className="text-lg text-center">{error}</p>
                    </div>
                ) : (
                    <>
                        <video ref={videoRef} autoPlay playsInline className={`w-full h-full object-cover ${facingMode === 'user' ? 'transform scale-x-[-1]' : ''}`}></video>
                        {hasMultipleCameras && (
                            <button
                                onClick={handleSwitchCamera}
                                className="absolute top-4 right-4 bg-black bg-opacity-50 text-white rounded-full h-12 w-12 flex items-center justify-center text-xl hover:bg-opacity-75 transition-all"
                                aria-label="Switch camera"
                            >
                                <i className="fa-solid fa-camera-rotate"></i>
                            </button>
                        )}
                    </>
                )}
                 <canvas ref={canvasRef} className="hidden"></canvas>
            </div>
            <div className="flex items-center space-x-4 mt-6">
                <button
                    onClick={onCancel}
                    className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-8 rounded-full transition-colors"
                >
                    취소
                </button>
                {!error && <button
                    onClick={handleCapture}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold w-20 h-20 rounded-full flex items-center justify-center text-3xl transition-transform transform hover:scale-110 ring-4 ring-white ring-opacity-50"
                    aria-label="Capture photo"
                >
                    <i className="fa-solid fa-camera"></i>
                </button>}
            </div>
        </div>
    );
};

export default CameraView;
