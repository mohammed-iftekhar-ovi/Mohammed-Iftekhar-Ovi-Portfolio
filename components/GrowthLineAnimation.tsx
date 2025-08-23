import React from 'react';

const GrowthLineAnimation: React.FC = () => {
    // This path is defined in a 100x100 viewbox, from bottom-left to top-right.
    const pathDefinition = "M 5 95 Q 25 80, 45 60 T 85 20 L 95 10";
    // The approximate length of the path above. Used for the line-drawing animation.
    const pathLength = 140;

    return (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <svg
                width="100%"
                height="100%"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute bottom-0 left-0"
            >
                {/* The animated line that draws itself across the screen */}
                <path
                    className="growth-line-path"
                    d={pathDefinition}
                    fill="none"
                    strokeDasharray={pathLength}
                    strokeDashoffset={pathLength}
                />
                {/* The glowing dot that travels along the path */}
                <circle
                    r="1"
                    className="growth-line-dot"
                >
                    <animateMotion
                        dur="8s"
                        repeatCount="indefinite"
                        rotate="auto"
                        path={pathDefinition}
                    />
                </circle>
            </svg>
        </div>
    );
};

export default GrowthLineAnimation;
