export function Navigation({ activeTab, onTabChange, items = [] }) {
    return (
        <nav className="fixed bottom-0 left-0 right-0 border-t border-white/10 bg-surface/95 backdrop-blur-lg pb-safe rounded-t-[1.5rem] shadow-[0_-10px_20px_-5px_rgba(0,0,0,0.3)]">
            <div className="flex justify-around items-center px-2 py-3">
                {items.map((item) => {
                    const isActive = activeTab === item.id;
                    const isTextIcon = item.type === 'text';

                    return (
                        <button
                            key={item.id}
                            onClick={() => onTabChange(item.id)}
                            className={`flex-1 min-w-0 flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300
                ${isActive ? 'scale-120' : 'scale-110 hover:opacity-80'}`}
                        >
                            {isTextIcon ? (
                                <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center text-[11px] font-black transition-all duration-300
                                    ${isActive
                                        ? 'bg-primary/20 border-primary text-primary shadow-[0_0_8px_rgba(37,99,235,0.15)]'
                                        : 'bg-background border-white/10 text-text-muted opacity-50'}`}>
                                    {item.label}
                                </div>
                            ) : (
                                <>
                                    <img
                                        src={item.icon}
                                        alt={item.label}
                                        className={`w-6 h-6 object-contain transition-all duration-300
                                            ${isActive
                                                ? '[filter:invert(34%)_sepia(50%)_saturate(4646%)_hue-rotate(213deg)_brightness(97%)_contrast(93%)]'
                                                : 'invert opacity-50 grayscale'}`}
                                    />
                                    <span className={`text-[10px] font-medium transition-colors
                                        ${isActive ? 'text-primary opacity-100' : 'text-text-muted opacity-70'}`}>
                                        {item.label}
                                    </span>
                                </>
                            )}
                        </button>
                    );
                })}
            </div>
        </nav>
    );
}
