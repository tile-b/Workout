export function WorkoutCard({ title, videoPlaceholderText = 'Video Placeholder' }) {
    return (
        <div className="bg-surface rounded-2xl p-4 border border-white/5 shadow-lg">
            <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-semibold text-text-main">{title}</h3>
            </div>

            {/* Video Placeholder */}
            <div className="aspect-video w-full rounded-xl border-2 border-dashed border-white/10 bg-black/20 flex items-center justify-center mb-3 group relative overflow-hidden">
                <div className="text-text-muted text-sm font-medium">{videoPlaceholderText}</div>
            </div>

            {/* Description Placeholder */}
            <div className="space-y-2">
                <div className="h-2 bg-white/10 rounded-full w-3/4"></div>
                <div className="h-2 bg-white/10 rounded-full w-1/2"></div>
            </div>
        </div>
    );
}
