// [역할] 여러 후보 중 하나를 고르는 선택 상자입니다.
// [흐름] 보여 주는 이름과 실제 저장할 값을 구분하고 선택 결과는 onChange로 전달합니다.

import React, { useState, useEffect, useRef } from "react";
import "./ComboBox.scss";

const ComboBox = (
    {
        title,
        label,
        name,
        options = [],
        value,
        onChange,
        placeholder = "선택해주세요",
        width = "100%",
        height = "42px",
        disabled = false,
        direction = "down"
    }) => {
    const [isOpen, setIsOpen] = useState(false);
    const comboRef = useRef(null);

    // [설명] 현재 선택된 옵션
    const selected = options.find(
        option => option.value === value
    );

    // [설명] 옵션 선택
    const handleSelect = (option) => {
        onChange?.(option.value);
        setIsOpen(false);
    };

    // [설명] 콤보박스 외부 클릭 시 닫기
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (comboRef.current &&!comboRef.current.contains(e.target)){
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown",handleClickOutside);
        };
    }, []);

    return (
        <div className="combo-box" ref={comboRef} style={{ width}} onKeyDown={(e) => {if (e.key === "Escape") setIsOpen(false);}}>
            {title && (<span className="combo-label">{title}</span>)}
            {name && (<input type="hidden" name={name} value={value ?? ""} disabled={disabled}/>)}
            <div className="combo-control">
                <button type="button" style={{ height }} className={`combo-select ${isOpen ? "active" : ""}`} onClick={() => setIsOpen(prev => !prev)} disabled={disabled} aria-expanded={isOpen} aria-label={label || placeholder}>
                    <span className="combo-value">{selected ? selected.label : placeholder}</span>
                    <span className="combo-arrow" />
                </button>
                {isOpen && !disabled && (<ul className={`combo-options ${direction === "up" ? "open-up" : ""}`}>{
                    options.map(option => (
                        <li key={option.value}>
                            <button type="button" className={ option.value === value ? "selected" : ""} onClick={() => handleSelect(option)}>{option.label}</button>
                        </li>
                    ))}
                </ul>)}
            </div>
        </div>
    );
};

export default ComboBox;