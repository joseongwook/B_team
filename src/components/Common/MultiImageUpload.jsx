import { useState, useRef, useEffect } from "react";
import "./MultiImageUpload.scss";

//사용법
/*
import MultiImageUpload from "../Common/MultiImageUpload";
const [images, setImages] = useState([]);

<MultiImageUpload
                        name="detailImages"
                        label="DETAIL IMG"
                        width="100%"
                        height="250px"
                        previewWidth="140px"
                        previewHeight="180px"
                        value={detailImages}
                        onChange={setDetailImages}
                        maxCount={10}
                        maxSize={10}
                    />
 */

// 허용 이미지 형식
const ALLOWED_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif"
];

// 개별 이미지 미리보기 컴포넌트
const ImagePreview = ({ file, objectFit }) => {
    const [preview, setPreview] = useState("");

    useEffect(() => {
        // 기존 등록 이미지 URL
        if (typeof file === "string") {
            setPreview(file);
            return;
        }

        // 새로 선택한 이미지
        const url = URL.createObjectURL(file);
        setPreview(url);

        // 메모리 누수 방지
        return () => URL.revokeObjectURL(url);
    }, [file]);

    return (
        <img src={preview || undefined} alt={file instanceof File ? file.name : "상세 이미지"} style={{ objectFit }}/>
    );
};


// 멀티 이미지 업로드 컴포넌트
const MultiImageUpload = (
    {
      name = "detailImages",
      label = "DETAIL IMG",
      width = "100%",
      height = "240px",
      previewWidth = "130px",
      previewHeight = "160px",
      value = [],
      onChange,
      maxCount = 10,
      maxSize = 10,
      objectFit = "contain",
      disabled = false,
      compact = false
    }) => {

    const inputRef = useRef(null);

    const [error, setError] = useState("");
    const [isDragging, setIsDragging] = useState(false);

    const isFull = value.length >= maxCount;

    // 파일 선택창 열기
    const openFileDialog = () => {
        if (!disabled && !isFull) {
            inputRef.current?.click();
        }
    };

    // 파일 추가 공통 함수
    const addFiles = (fileList) => {

        if (disabled) return;

        const files = Array.from(fileList);
        const validFiles = [];
        const errors = [];

        files.forEach(file => {

            // 확장자 검사
            if (!ALLOWED_TYPES.includes(file.type)) {
                errors.push(`${file.name}: 지원하지 않는 이미지 형식`);
                return;
            }

            // 파일 용량 검사
            if (file.size > maxSize * 1024 * 1024) {
                errors.push(`${file.name}: ${maxSize}MB 초과`);
                return;
            }

            // 중복 파일 검사
            const isDuplicate = [...value, ...validFiles].some(item => item instanceof File && item.name === file.name && item.size === file.size && item.lastModified === file.lastModified);

            if (isDuplicate) {
                errors.push(`${file.name}: 이미 등록된 파일`);
                return;
            }
            validFiles.push(file);
        });

        // 최대 등록 가능 개수
        const remainingCount = Math.max(0,maxCount - value.length);

        const newFiles = validFiles.slice(0, remainingCount);

        if (validFiles.length > remainingCount) {
            errors.push(`이미지는 최대 ${maxCount}개까지 등록 가능합니다.`);
        }

        if (newFiles.length > 0) {
            onChange?.([...value, ...newFiles]);
        }

        setError(errors.join("\n"));
    };


    // 파일 선택 이벤트
    const handleFileChange = (e) => {
        addFiles(e.target.files);

        // 동일한 파일 재선택 가능
        e.target.value = "";
    };


    // 개별 이미지 삭제
    const handleRemove = (index) => {
        if (disabled) return;
        onChange?.(value.filter((_, i) => i !== index));
        setError("");
    };


    // 전체 이미지 삭제
    const handleRemoveAll = () => {
        if (disabled) return;

        onChange?.([]);
        setError("");
    };


    // 이미지 순서 변경
    const handleMove = (index, direction) => {

        if (disabled) return;

        const targetIndex = index + direction;

        if (targetIndex < 0 ||targetIndex >= value.length) {
            return;
        }

        const newImages = [...value];

        [newImages[index], newImages[targetIndex]] = [
            newImages[targetIndex],
            newImages[index]
        ];

        onChange?.(newImages);
    };


    // 드래그 앤 드롭
    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);

        if (!disabled) {
            addFiles(e.dataTransfer.files);
        }
    };


    return (
        <div className={`multi-image-upload ${compact ? "compact" : ""} ${disabled ? "disabled" : ""}`} style={{width,"--preview-width": typeof previewWidth === "number"? `${previewWidth}px`: previewWidth,"--preview-height": typeof previewHeight === "number"? `${previewHeight}px`: previewHeight}}>

            {/* 실제 파일 선택 input */}
            <input type="file" ref={inputRef} name={name} accept="image/jpeg,image/png,image/webp,image/gif" multiple hidden disabled={disabled || isFull} onChange={handleFileChange}/>


            {/* 이미지 등록 영역 */}
            <div className={["multi-upload-area",value.length > 0 ? "has-images" : "",isDragging ? "dragging" : ""].join(" ")}style={{ height }}onDragOver={(e) => {
                    e.preventDefault();
                    if (!disabled && !isFull) {
                        setIsDragging(true);
                    }
                }}

                onDragLeave={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                        setIsDragging(false);
                    }
                }}
                onDrop={handleDrop}>

                {/* 등록된 이미지가 없을 경우 */}
                {compact ? (
                    <div className="compact-preview-list">
                        {value.map((file, index) => (
                            <div className="compact-preview-item" key={`${file instanceof File ? file.name : file}-${index}`}>
                                <ImagePreview file={file} objectFit={objectFit}/>
                                {!disabled && (
                                    <button
                                        type="button"
                                        className="image-remove"
                                        aria-label={`${index + 1}번 이미지 삭제`}
                                        onClick={() => handleRemove(index)}
                                    >
                                        ×
                                    </button>
                                )}
                            </div>
                        ))}
                        {value.length === 0 && (
                            <button type="button" className="multi-placeholder" onClick={openFileDialog} disabled={disabled || isFull}>
                                <strong className="placeholder-title">{label}</strong>
                                <span className="placeholder-message">등록된 이미지 없음</span>
                                <span className="placeholder-guide">클릭하여 이미지를 등록하세요</span>
                            </button>
                        )}
                    </div>
                ) : value.length === 0 ? (
                    <button type="button" className="multi-placeholder" onClick={openFileDialog} disabled={disabled || isFull}>
                        <div className="multi-upload-icon">
                            <svg
                                width="30"
                                height="30"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true">
                                <rect x="5" y="5" width="16" height="16" rx="3" />
                                <path d="M17 2H5a3 3 0 0 0-3 3v12" />
                                <circle cx="10" cy="10" r="1.5" />
                                <path d="m21 16-5-5L5 21" />
                            </svg>
                        </div>
                        <strong className="placeholder-title">
                            {label}
                        </strong>
                        <span className="placeholder-message">
                            등록된 이미지가 없습니다.
                        </span>

                        <span className="placeholder-guide">
                            클릭하거나 이미지를 드래그하여 등록하세요.
                        </span>
                        <span className="placeholder-info">
                            JPG, PNG, WEBP, GIF · 최대 {maxCount}개
                        </span>
                    </button>) : (

                    /* 등록된 이미지 목록 */
                    <div className="multi-preview-list">
                        {value.map((file, index) => (
                            <div className="multi-preview-item" key={index}>
                                <div className="multi-preview-image">

                                    {/* 이미지 순번 */}
                                    <span className="image-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                                    {/* 이미지 미리보기 */}
                                    <ImagePreview
                                        file={file}
                                        objectFit={objectFit}
                                    />

                                    {/* 개별 삭제 버튼 */}
                                    {!disabled && (
                                        <button
                                            type="button"
                                            className="image-remove"
                                            aria-label={`${index + 1}번 이미지 삭제`}
                                            onClick={() => handleRemove(index)}
                                        >
                                            ×
                                        </button>
                                    )}

                                </div>


                                {/* 파일 이름 */}
                                <span
                                    className="image-filename"
                                    title={file instanceof File ? file.name : file}
                                >
                  {file instanceof File
                      ? file.name
                      : file.split("/").pop()
                  }
                </span>


                                {/* 이미지 순서 변경 */}
                                <div className="image-order">

                                    <button
                                        type="button"
                                        disabled={disabled || index === 0}
                                        onClick={() => handleMove(index, -1)}
                                        aria-label="앞으로 이동"
                                    >
                                        ‹
                                    </button>

                                    <button
                                        type="button"
                                        disabled={
                                            disabled || index === value.length - 1
                                        }
                                        onClick={() => handleMove(index, 1)}
                                        aria-label="뒤로 이동"
                                    >
                                        ›
                                    </button>

                                </div>

                            </div>

                        ))}


                        {/* 이미지 추가 버튼 */}
                        {!disabled && !isFull && (
                            <button type="button" className="multi-add-button" onClick={openFileDialog}>
                                <span className="add-icon">+</span>
                                <span>이미지 추가</span>
                            </button>
                        )}

                    </div>
                )}

            </div>


            {/* 하단 파일 선택 및 삭제 버튼 */}
            <div className="multi-upload-footer">

        <span className="upload-count">
          등록된 이미지
          <strong> {value.length}</strong>
            {" / "}{maxCount}
        </span>

                <div className="multi-upload-buttons">

                    {value.length > 0 && (
                        <button
                            type="button"
                            className="remove-all-button"
                            onClick={handleRemoveAll}
                            disabled={disabled}
                        >
                            전체 삭제
                        </button>
                    )}

                    <button type="button" className="select-file-button" onClick={openFileDialog} disabled={disabled || isFull}>파일 선택</button>
                </div>
            </div>


            {/* 안내 메시지 */}
            <span className="multi-upload-guide">
                이미지당 최대 {maxSize}MB /
                등록된 순서대로 상품 상세페이지에 표시됩니다.
            </span>


            {/* 오류 메시지 */}
            {error && (<div className="multi-upload-error" role="alert">{error}</div>)}
        </div>
    );
};

export default MultiImageUpload;