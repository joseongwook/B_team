// [역할] 상품 정보 고시의 항목명과 설명을 편집합니다.
// [흐름] 행마다 고유 번호를 붙여 중간 행을 지워도 다른 입력값이 섞이지 않게 합니다.

const AdminProductNotice = ({
                           value = [],
                           onChange,
                           width = "100%",
                           height = "40px",
                           backgroundColor = "#ffffff",
                           titlePlaceholder = "항목명을 입력해주세요.",
                           contentPlaceholder = "상세 내용을 입력해주세요.",
                       }) => {

    // [설명] 행 추가
    const handleAdd = () => {
        const newItem = {
            id: crypto.randomUUID(),
            title: "",
            content: "",
        };

        onChange([...value, newItem]);
    };

    // [설명] 행 삭제
    const handleDelete = (id) => {
        onChange(
            value.filter((item) => item.id !== id)
        );
    };

    // [설명] 입력값 변경
    const handleChange = (id, name, inputValue) => {
        onChange(
            value.map((item) =>
                item.id === id
                    ? { ...item, [name]: inputValue }
                    : item
            )
        );
    };

    return (
        <div className="AdminProductNotice" style={{width,"--input-height": height,"--input-bg": backgroundColor,}}>
            <div className="productNotice_form">
                <ul>
                    {value.map((item) => (
                        <li key={item.id}>
                            {/* [화면] 항목명 */}
                            <div className="productNotice_form_title">
                                <input type="text" value={item.title} placeholder={titlePlaceholder} aria-label="항목명" onChange={(e) => handleChange( item.id,"title",e.target.value)}/>
                            </div>

                            {/* [화면] 상세 내용 */}
                            <div className="productNotice_form_content">
                                <input type="text" value={item.content} placeholder={contentPlaceholder} aria-label="상세 내용" onChange={(e) => handleChange(item.id,"content",e.target.value)}/>
                            </div>

                            {/* [화면] 삭제 버튼 */}
                            <div className="productNotice_form_delete">
                                <button type="button" aria-label="항목 삭제" onClick={() => handleDelete(item.id)}>
                                    −
                                </button>
                            </div>

                        </li>
                    ))}
                </ul>
            </div>

            {/* [화면] 행 추가 버튼 */}
            <div className="productNotice_insert">
                <button type="button" onClick={handleAdd}>
                    + 항목 추가
                </button>
            </div>
        </div>
    );
};

export default AdminProductNotice;