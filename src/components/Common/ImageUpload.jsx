import { useState, useRef, useEffect } from "react";
import "./ImageUpload.scss";

//사용법

/*
import ImageUpload from "../Common/ImageUpload";
const [image, setImage] = useState(null);
<ImageUpload label="THUMB IMG" width="151px" height="156px" value={baseImage} onChange={setBaseImage}/>
*/

const ImageUpload = ({
        name,
        label = "IMAGE",
        width = "150px",
        height = "150px",
        value = null,
        onChange,
        maxSize = 5,
        disabled = false,
        objectFit = "contain",
        inputImageLabel = "이미지 사이즈 : 250 X 250"
     }) => {
        const inputRef = useRef(null);
        const [preview, setPreview] = useState("");
        const [error, setError] = useState("");

        // 허용할 이미지 형식
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
            "image/gif"
        ];

    // 이미지 미리보기 생성
    useEffect(() => {
        // 기존에 등록된 이미지 URL
        if (typeof value === "string") {
            setPreview(value);
            return;
        }

        // 새로 선택한 이미지 파일
        if (value instanceof File) {
            const imageUrl = URL.createObjectURL(value);
            setPreview(imageUrl);

            // 메모리 누수 방지
            return () => {
                URL.revokeObjectURL(imageUrl);
            };
        }

        setPreview("");
    }, [value]);

    // 파일 선택창 열기
    const openFileDialog = () => {
        if (!disabled) {
            inputRef.current?.click();
        }
    };

    // 파일 선택 이벤트
    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        // 동일한 파일 재선택 가능
        e.target.value = "";
        setError("");
        // 이미지 형식 검사
        if (!allowedTypes.includes(file.type)) {
            setError("이미지 파일만 등록할 수 있습니다.");
            return;
        }

        // 파일 용량 검사
        if (file.size > maxSize * 1024 * 1024) {
            setError(`${maxSize}MB 이하로 등록해주세요.`);
            return;
        }

        onChange?.(file);
    };

    // 이미지 삭제
    const handleRemove = () => {
        onChange?.(null);
        setError("");

        if (inputRef.current) {
            inputRef.current.value = "";
        }
    };

    return (
        <div className={`image-upload ${disabled ? "disabled" : ""}`} style={{ width }}>
            {/* 실제 파일 input */}
            <input ref={inputRef} type="file" name={name} accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleFileChange} disabled={disabled} hidden/>

            {/* 이미지 미리보기 영역 */}
            <div className={`upload-preview ${preview ? "has-image" : ""}`} style={{ height }}>
                <button type="button" className="preview-trigger" onClick={openFileDialog} disabled={disabled} aria-label={`${label} 이미지 선택`}>
                    {preview ? (<img src={preview} alt={`${label} 미리보기`} style={{ objectFit }}/>) :
                        (<div className="upload-placeholder">
                            <strong className="upload-label">{label}</strong>
                            <span className="upload-message">등록된 이미지 없음</span>
                            <span className="upload-guide">{inputImageLabel}</span>
                        </div>
                    )}
                </button>

                {/* 이미지 삭제 버튼 */}
                {preview && !disabled && (<button type="button" className="upload-remove" onClick={handleRemove} aria-label={`${label} 이미지 삭제`}> × </button>)}
            </div>

            {/* 파일 선택 버튼 */}
            <button type="button" className="upload-button" onClick={openFileDialog}disabled={disabled}>
                {preview ? "이미지 변경" : "파일 선택"}
            </button>

            {/* 파일명 표시 */}
            {value instanceof File && (<span className="upload-filename" title={value.name}>
            {value.name}
        </span>
        )}

        {/* 오류 메시지 */}
        {error && (<span className="upload-error" role="alert">{error}</span>)}
        </div>
    );
};

export default ImageUpload;