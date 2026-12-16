// Simple hand-drawn style herb sprig, used as a faint decoration.
const leaves = [[28, 165, -70], [36, 150, 15], [52, 128, -65], [64, 112, 20], [80, 90, -60], [92, 70, 25], [104, 46, -50], [110, 28, 10]];

export default function Herbs({ className = "" }: { className?: string }) {
    return (
        <svg className={"herbs " + className} viewBox="0 0 160 200" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
            <path d="M12 196C40 150 74 96 112 14" />
            {leaves.map(([x, y, r], i) => (
                <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(.9)`}>
                    <path d="M0 0C10-14 30-14 42 0C30 14 10 14 0 0Z" />
                    <path d="M2 0H38" />
                </g>
            ))}
        </svg>
    );
}