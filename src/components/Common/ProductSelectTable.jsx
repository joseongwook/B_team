import { useEffect, useRef, useState } from "react";
import "./ProductSelectTable.scss";


// 기본 테이블 컬럼 설정
const DEFAULT_COLUMNS = [
    { key: "product_name", label: "상품", width: "35%" },
    { key: "category_name", label: "카테고리", width: "35%" },
    { key: "product_id", label: "상품번호", width: "15%" },
    { key: "stock", label: "재고", width: "10%" }
];


// 숫자로 전달된 크기를 px 단위로 변환
const toCssSize = value => {
    return typeof value === "number"? `${value}px`: value;
};


// 상품 이미지 컴포넌트
// 이미지가 없거나 로딩에 실패하면 NO IMAGE 표시
const ProductImage = ({ image, alt, objectFit }) => {

    const [failed, setFailed] = useState(false);

    if (!image || failed) {
        return (
            <div className="product-no-image">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="3" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="m21 15-5-5L5 21" />
                </svg>
                <span>NO IMAGE</span>
            </div>
        );
    }

    return (
        <img src={image} alt={alt} style={{ objectFit }} loading="lazy" onError={() => setFailed(true)}/>
    );
};


// 공통 상품 선택 테이블
const ProductSelectTable = ({

                                // 기본 설정
                                name = "products",
                                caption = "검색된옵션",
                                data = [],
                                columns = DEFAULT_COLUMNS,
                                rowKey = "product_id",

                                // 체크박스 설정
                                selectedIds = [],
                                onChange,
                                disabled = false,

                                // 테이블 크기 및 디자인
                                width = "100%",
                                rowHeight = "70px",
                                headerHeight = "44px",
                                checkboxWidth = "5%",

                                // 최대 표시 상품 개수
                                maxVisibleRows = 3,

                                // 테이블 색상 설정
                                headerBackground = "#f5f6f8",
                                backgroundColor = "#ffffff",
                                selectedBackground = "#edf5ff",
                                hoverBackground = "#f8fafc",
                                borderColor = "#e0e0e0",

                                // 상품 이미지 설정
                                imageWidth = "50px",
                                imageHeight = "50px",
                                imageGap = "8px",
                                objectFit = "cover",

                                // 상품명 및 브랜드명 설정
                                fontSize = "14px",
                                brandFontSize = "12px",

                                // 상품 데이터 필드명
                                imageKey = "thumb_image",
                                productNameKey = "product_name",
                                brandKey = "brand_name",

                                // 상품명 클릭 이벤트
                                onProductClick,

                                // 데이터가 없을 경우 표시 문구
                                emptyMessage = "등록된 상품이 없습니다."

                            }) => {
    const allCheckRef = useRef(null);

    // 최대 표시 개수 초과 시 내부 스크롤 적용
    const isScrollable = data.length > maxVisibleRows;

    // 선택된 상품 ID
    const selectedSet = new Set(selectedIds);


    // 현재 테이블에 존재하는 선택 상품 ID
    const checkedIds = data
        .filter(item => selectedSet.has(item[rowKey]))
        .map(item => item[rowKey]);


    // 전체 선택 여부
    const isAllChecked =
        data.length > 0 &&
        checkedIds.length === data.length;


    // 일부 선택 여부
    const isIndeterminate =
        checkedIds.length > 0 &&
        !isAllChecked;


    // 전체 체크박스 중간 선택 상태 표시
    useEffect(() => {

        if (allCheckRef.current) {
            allCheckRef.current.indeterminate = isIndeterminate;
        }

    }, [isIndeterminate]);


    // 전체 선택 및 해제
    const handleAllCheck = checked => {

        if (disabled) return;

        onChange?.(
            checked
                ? data.map(item => item[rowKey])
                : []
        );

    };


    // 개별 상품 선택 및 해제
    const handleCheck = (id, checked) => {

        if (disabled) return;

        const newSelectedIds = checked
            ? [...new Set([...checkedIds, id])]
            : checkedIds.filter(item => item !== id);

        onChange?.(newSelectedIds);

    };


    // 상품 이미지 + 상품명 + 브랜드명 출력
    const renderProductInfo = item => {

        const productName = item[productNameKey];
        const brandName = item[brandKey];
        const image = item[imageKey];

        return (
            <div
                className="product-info"
                style={{ gap: imageGap }}
            >

                {/* 상품 이미지 */}
                <div
                    className="product-image"
                    style={{
                        width: imageWidth,
                        height: imageHeight
                    }}
                >

                    <ProductImage
                        key={image || "no-image"}
                        image={image}
                        alt={productName || "상품 이미지"}
                        objectFit={objectFit}
                    />

                </div>


                {/* 상품명 및 브랜드명 */}
                <div className="product-text">

                    {/* 상품명 클릭 이벤트가 있을 경우 */}
                    {onProductClick ? (

                        <button
                            type="button"
                            className="product-name clickable"
                            style={{ fontSize }}
                            title={productName}
                            onClick={() => onProductClick(item)}
                        >
                            {productName || "-"}
                        </button>

                    ) : (

                        <strong
                            className="product-name"
                            style={{ fontSize }}
                            title={productName}
                        >
                            {productName || "-"}
                        </strong>

                    )}


                    {/* 브랜드명 */}
                    <span
                        className="product-brand"
                        style={{ fontSize: brandFontSize }}
                        title={brandName}
                    >
            {brandName || "브랜드 없음"}
          </span>

                </div>

            </div>
        );

    };


    // 컬럼별 데이터 출력
    const renderCell = (column, item) => {

        const value = item[column.key];


        // 외부에서 render 함수를 지정한 경우
        if (column.render) {
            return column.render(value, item);
        }


        // 상품 이미지 + 상품명 + 브랜드명
        if (column.key === productNameKey) {
            return renderProductInfo(item);
        }


        // 재고 수량
        if (column.key === "stock") {
            return (
                <strong className="product-stock">
                    {value?.toLocaleString("ko-KR") ?? "-"}
                </strong>
            );
        }


        // 일반 데이터
        return (
            <span
                className="table-cell-text"
                title={value == null ? "" : String(value)}
            >
        {value ?? "-"}
      </span>
        );

    };


    return (
        <div
            className={`product-select-table ${
                isScrollable ? "scrollable" : ""
            }`}
            style={{
                width,

                // 테이블 높이 설정
                "--row-height": toCssSize(rowHeight),
                "--header-height": toCssSize(headerHeight),
                "--image-height": toCssSize(imageHeight),
                "--product-font-size": toCssSize(fontSize),
                "--brand-font-size": toCssSize(brandFontSize),

                // 최대 표시 상품 개수
                "--visible-rows": maxVisibleRows,

                // 테이블 색상 설정
                "--table-header": headerBackground,
                "--table-background": backgroundColor,
                "--table-selected": selectedBackground,
                "--table-hover": hoverBackground,
                "--table-border": borderColor
            }}
        >

            {/* FormData 전체 상품 목록 */}
            <input
                type="hidden"
                name={name}
                value={JSON.stringify(data)}
            />


            {/* FormData 선택된 상품 ID */}
            <input
                type="hidden"
                name={`${name}SelectedIds`}
                value={JSON.stringify(checkedIds)}
            />


            {/* 테이블 시작 */}
            <table>

                <caption>{caption}</caption>


                {/* 테이블 컬럼 너비 */}
                <colgroup>

                    <col style={{ width: checkboxWidth }} />

                    {columns.map(column => (
                        <col
                            key={column.key}
                            style={{ width: column.width }}
                        />
                    ))}

                </colgroup>


                {/* 테이블 헤더 */}
                <thead>
                <tr>

                    {/* 전체 선택 체크박스 */}
                    <th scope="col" className="checkbox-cell">

                        <input
                            ref={allCheckRef}
                            type="checkbox"
                            checked={isAllChecked}
                            disabled={disabled || data.length === 0}
                            onChange={e =>
                                handleAllCheck(e.target.checked)
                            }
                            aria-label="전체 상품 선택"
                        />

                    </th>


                    {/* 컬럼 제목 */}
                    {columns.map(column => (

                        <th
                            key={column.key}
                            scope="col"
                            style={{
                                textAlign:
                                    column.align ||
                                    (column.key === productNameKey
                                        ? "left"
                                        : "center")
                            }}
                        >
                            {column.label}
                        </th>

                    ))}

                </tr>
                </thead>


                {/* 테이블 데이터 */}
                <tbody>

                {data.length > 0 ? (

                    data.map(item => {

                        const id = item[rowKey];
                        const isChecked = selectedSet.has(id);

                        return (
                            <tr
                                key={id}
                                className={isChecked ? "selected" : ""}
                            >

                                {/* 개별 체크박스 */}
                                <td className="checkbox-cell">

                                    <input
                                        type="checkbox"
                                        checked={isChecked}
                                        disabled={disabled}
                                        onChange={e =>
                                            handleCheck(id, e.target.checked)
                                        }
                                        aria-label={`${id}번 상품 선택`}
                                    />

                                </td>


                                {/* 상품 데이터 */}
                                {columns.map(column => (

                                    <td
                                        key={column.key}
                                        data-column={column.key}
                                        style={{
                                            textAlign:
                                                column.align ||
                                                (column.key === productNameKey
                                                    ? "left"
                                                    : "center")
                                        }}
                                    >
                                        {renderCell(column, item)}
                                    </td>

                                ))}

                            </tr>
                        );

                    })

                ) : (

                    // 데이터가 없을 경우
                    <tr>
                        <td colSpan={columns.length + 1} className="empty-data">
                            {emptyMessage}
                        </td>
                    </tr>

                )}
                </tbody>
            </table>
        </div>
    );
};

export default ProductSelectTable;