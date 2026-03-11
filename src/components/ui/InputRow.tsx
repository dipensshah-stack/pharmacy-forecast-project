import React from 'react';

interface InputRowProps {
    label: string;
    tooltip?: string;
    value: string | number;
    onChange: (val: string) => void;
    type?: 'text' | 'number';
    prefix?: string;
    suffix?: string;
    step?: string;
    min?: string;
}

const InputRow: React.FC<InputRowProps> = ({
    label, tooltip, value, onChange, type = 'number', prefix, suffix, step, min
}) => {
    return (
        <div className="form-group">
            <label className="form-label" title={tooltip}>
                {label}
                {tooltip && <span style={{ marginLeft: '4px', cursor: 'help', color: 'var(--accent-primary)' }}>ⓘ</span>}
            </label>
            <div className={`input-with-icon`}>
                {prefix && <span className="input-icon left">{prefix}</span>}
                <input
                    type={type}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className={`form-input ${prefix ? 'pl' : ''} ${suffix ? 'pr' : ''}`}
                    step={step}
                    min={min}
                />
                {suffix && <span className="input-icon right">{suffix}</span>}
            </div>
        </div>
    );
};

export default InputRow;
