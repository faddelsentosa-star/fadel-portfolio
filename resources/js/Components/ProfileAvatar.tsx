import React, { useEffect, useState } from 'react';

interface ProfileAvatarProps {
    src?: string | null;
    alt?: string;
    className?: string;
    imgClassName?: string;
    fallbackClassName?: string;
    initials?: string;
}

export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
    src,
    alt = 'Muhammad Fadel Sentosa',
    className = 'h-16 w-16 rounded-2xl',
    imgClassName = '',
    fallbackClassName = 'text-xl',
    initials = 'MF',
}) => {
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        setFailed(false);
    }, [src]);

    const showImage = Boolean(src) && !failed;

    return (
        <div
            className={`relative overflow-hidden bg-gradient-to-br from-cyan-400/20 via-[#0B101D] to-violet-500/25 ${className}`}
        >
            {showImage ? (
                <img
                    src={src as string}
                    alt={alt}
                    loading="eager"
                    onError={() => setFailed(true)}
                    className={`h-full w-full object-cover object-top transition-transform duration-500 ${imgClassName}`}
                />
            ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#0B101D]">
                    <span
                        className={`bg-gradient-to-br from-cyan-300 to-violet-400 bg-clip-text font-display font-bold tracking-tight text-transparent ${fallbackClassName}`}
                    >
                        {initials}
                    </span>
                </div>
            )}
        </div>
    );
};
