import { useRef, useEffect } from 'react';

export function SubNavigation({ items = [], activeItem, onItemChange }) {
    const scrollRef = useRef(null);

    // Auto-scroll to active item
    useEffect(() => {
        if (scrollRef.current && activeItem) {
            const activeElement = scrollRef.current.querySelector(`[data-id="${activeItem}"]`);
            if (activeElement) {
                activeElement.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }
        }
    }, [activeItem]);

    if (!items.length) return null;

    return (
        <div className="w-full overflow-x-auto no-scrollbar py-2 z-0 relative">
            <div
                ref={scrollRef}
                className="flex items-center justify-start px-2 min-w-max"
            >
                {items.map((item) => {
                    const isActive = activeItem === item.id;
                    const isTextIcon = item.type === 'text';

                    return (
                        <button
                            key={item.id}
                            data-id={item.id}
                            onClick={() => onItemChange(item.id)}
                            className={`flex flex-col items-center gap-1 p-2 min-w-[70px] rounded-xl transition-all duration-300
                                ${isActive ? 'scale-110 opacity-100' : 'scale-100 opacity-60 hover:opacity-80'}`}
                        >
                            {isTextIcon ? (
                                <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-[10px] font-black transition-all duration-300
                                    ${isActive
                                        ? 'bg-primary/20 border-primary text-primary shadow-[0_0_8px_rgba(37,99,235,0.15)]'
                                        : 'bg-background border-white/10 text-text-muted opacity-50'}`}>
                                    {item.label}
                                </div>
                            ) : (
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 border border-transparent
                                     ${isActive ? 'bg-white/10 border-white/10' : ''}`}>
                                    {item.icon ? (
                                        <img
                                            src={isActive && item.activeIcon ? item.activeIcon : item.icon}
                                            alt={item.label}
                                            className={`w-6 h-6 object-contain transition-all duration-300
                                                ${isActive
                                                    ? '[filter:invert(34%)_sepia(50%)_saturate(4646%)_hue-rotate(213deg)_brightness(97%)_contrast(93%)]'
                                                    : 'invert opacity-50 grayscale'}`}
                                        />
                                    ) : (
                                        // Placeholder for missing icons
                                        <div className={`w-6 h-6 rounded-full bg-white/20 transition-all duration-300
                                            ${isActive ? 'bg-primary' : ''}`} />
                                    )}
                                </div>
                            )}
                            <span className={`text-[10px] font-medium transition-colors whitespace-nowrap
                                ${isActive ? 'text-primary opacity-100' : 'text-text-muted opacity-70'}`}>
                                {item.label}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
