import ComboBox from "./ComboBox";
import "./CategorySelect.scss";

const CategorySelect = ({
                            categories = [],
                            value = [],
                            onChange,
                            depth = 3,
                            width = "200px",
                            height = "42px",
                            gap = "12px",
                            rootValue = null,
                            titles = ["1Depth 카테고리","2Depth 카테고리","3Depth 카테고리"],
                            labels = ["대분류", "중분류", "소분류"],
                            disabled = false
                        }) => {

    // 상위 카테고리에 해당하는 하위 옵션 조회
    const getOptions = (parentId) => {
        return categories
            .filter(item =>
                item.high_category === parentId
            )
            .map(item => ({
                value: item.category_id,
                label: item.category_name
            }));
    };


    // 콤보박스 선택값 변경
    const handleChange = (index, selectedValue) => {

        // 동일한 항목을 다시 선택하면 기존 값 유지
        if (value[index] === selectedValue) return;

        // 변경한 단계 이전의 카테고리만 유지
        const newValue = value.slice(0, index);

        // 새롭게 선택한 카테고리 추가
        if (selectedValue !== "") {
            newValue.push(selectedValue);
        }

        // 부모 컴포넌트에 변경된 배열 전달
        onChange?.(newValue);
    };


    return (
        <div
            className="category-select"
            style={{ gap }}
        >

            {Array.from({ length: depth }, (_, index) => {

                // 첫 번째 콤보박스는 최상위 카테고리 조회
                // 두 번째부터는 이전 콤보박스의 선택값 사용
                const parentId = index === 0
                    ? rootValue
                    : value[index - 1];


                // 이전 단계 카테고리 선택 여부
                const isParentSelected =
                    index === 0 ||
                    (parentId != null && parentId !== "");


                // 현재 콤보박스의 옵션
                const options = isParentSelected
                    ? getOptions(parentId)
                    : [];


                // 콤보박스 상단 제목
                const label = labels[index]
                    || `${index + 1}차 카테고리`;

                const title = titles[index] || `${index + 1}차`;

                return (
                    <ComboBox
                        key={`${index}-${parentId}`}
                        name={`category_${index + 1}`}
                        label={label}
                        title={title}
                        width={width}
                        height={height}
                        placeholder={`${label} 선택`}
                        options={options}
                        value={value[index] ?? ""}
                        disabled={
                            disabled ||
                            !isParentSelected ||
                            options.length === 0
                        }
                        onChange={selectedValue =>
                            handleChange(index, selectedValue)
                        }
                    />
                );

            })}

        </div>
    );
};

export default CategorySelect;