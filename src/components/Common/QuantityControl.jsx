// [역할] 수량을 늘리거나 줄이는 공통 버튼입니다.
// [흐름] 부모가 전달한 value를 표시하고 범위 안에서 계산한 새 수량을 onChange로 돌려줍니다.

import "./QuantityControl.scss";

const QuantityControl = ({
                             label = "",
                             value = 1,
                             onChange,
                             min = 1,
                             max = 999,
                             step = 1,
                             width = "100px",
                             height = "32px",
                             backgroundColor = "#ffffff",
                             color = "#333333",
                             border = "none",
                             borderRadius = "4px",
                             fontSize = "14px",
                             disabled = false
                         }) => {

    // [설명] 수량 감소
    const handleDecrease = () => {
        if (disabled || value <= min) return;

        onChange?.(Math.min(max, Math.max(min, value - step)));
    };

    // [설명] 수량 증가
    const handleIncrease = () => {
        if (disabled || value >= max) return;
        onChange?.(Math.min(max, value + step));
    };

    return (
        <div className="quantity-control">

            {/* [화면] 라벨 */}
            {label && (<span className="quantity-label">{label}</span>)}

            {/* [화면] 수량 증감 영역 */}
            <div className={`quantity-box ${disabled ? "disabled" : ""}`} style={{width,height,backgroundColor,color,border,borderRadius,fontSize}} role="group" aria-label={label || "수량"}>
                {/* [화면] 수량 감소 */}
                <button type="button" className="quantity-btn minus" onClick={handleDecrease} disabled={disabled || value <= min} aria-label="수량 감소">
                    <span />
                </button>

                {/* [화면] 현재 수량 */}
                <span className="quantity-value" aria-live="polite">{value}</span>

                {/* [화면] 수량 증가 */}
                <button type="button" className="quantity-btn plus" onClick={handleIncrease} disabled={disabled || value >= max} aria-label="수량 증가">
                    <span />
                </button>

            </div>

        </div>
    );
};

export default QuantityControl;