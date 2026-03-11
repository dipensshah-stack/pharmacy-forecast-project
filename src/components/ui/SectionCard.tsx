import React from 'react';

interface SectionCardProps {
    title: string;
    icon?: React.ReactNode;
    children: React.ReactNode;
}

const SectionCard: React.FC<SectionCardProps> = ({ title, icon, children }) => {
    return (
        <div className="glass-panel mb-8 animate-fade-in stagger-1">
            <div className="card-header">
                <div className="card-title">
                    {icon}
                    {title}
                </div>
            </div>
            <div>
                {children}
            </div>
        </div>
    );
};

export default SectionCard;
