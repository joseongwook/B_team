import React, { useState, useEffect, useRef } from "react";
import "./ComboBox.scss";

// 사용법

/*
import ComboBox from "../Common/ComboBox";
const options = [
    { value: "option1", label: "옵션 1" },
    { value: "option2", label: "옵션 2" },
    { value: "option3", label: "옵션 3" }
];
const [selectedOption, setSelectedOption] = useState(null);

<ComboBox
    label="카테고리 선택"
    name="category"
    options={options}
    value={selectedOption}
    onChange={setSelectedOption}
    width="{넓이}"
    height="{높이}"
/>
*/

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

    // 현재 선택된 옵션
    const selected = options.find(
        option => option.value === value
    );

    // 옵션 선택
    const handleSelect = (option) => {
        onChange?.(option.value);
        setIsOpen(false);
    };

    // 콤보박스 외부 클릭 시 닫기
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