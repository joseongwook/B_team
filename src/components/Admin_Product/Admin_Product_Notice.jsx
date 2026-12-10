const AdminProductNotice = ({
                           value = [],
                           onChange,
                           width = "100%",
                           height = "40px",
                           backgroundColor = "#ffffff",
                           titlePlaceholder = "항목명을 입력해주세요.",
                           contentPlaceholder = "상세 내용을 입력해주세요.",
                       }) => {

    // 행 추가
    const handleAdd = () => {
        const newItem = {
            id: crypto.randomUUID(),
            title: "",
            content: "",
        };

        onChange([...value, newItem]);
    };

    // 행 삭제
    const handleDelete = (id) => {
        onChange(
            value.filter((item) => item.id !== id)
        );
    };

    // 입력값 변경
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
                            {/* 항목명 */}
                            <div className="productNotice_form_title">
                                <input type="text" value={item.title} placeholder={titlePlaceholder} aria-label="항목명" onChange={(e) => handleChange( item.id,"title",e.target.value)}/>
                            </div>

                            {/* 상세 내용 */}
                            <div className="productNotice_form_content">
                                <input type="text" value={item.content} placeholder={contentPlaceholder} aria-label="상세 내용" onChange={(e) => handleChange(item.id,"content",e.target.value)}/>
                            </div>

                            {/* 삭제 버튼 */}
                            <div className="productNotice_form_delete">
                                <button type="button" aria-label="항목 삭제" onClick={() => handleDelete(item.id)}>
                                    −
                                </button>
                            </div>

                        </li>
                    ))}
                </ul>
            </div>

            {/* 행 추가 버튼 */}
            <div className="productNotice_insert">
                <button type="button" onClick={handleAdd}>
                    + 항목 추가
                </button>
            </div>
        </div>
    );
};

export default AdminProductNotice;