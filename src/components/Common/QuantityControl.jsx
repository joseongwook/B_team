import "./QuantityControl.scss";
import {useState} from "react";

//사용법
// import QuantityControl from "../Common/QuantityControl";
//
// const [quantity, setQuantity] = useState(1);
// <QuantityControl
//     label="수량"
//     value={quantity}
//     onChange={setQuantity}
//     width="120px"
//     height="36px"
//     backgroundColor="#f5f5f5"
//     color="#333333"
//     border="1px solid #dddddd"
//     borderRadius="5px"
//     fontSize="14px" />
// 
// 하단 초기값 참고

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

    // 수량 감소
    const handleDecrease = () => {
        if (disabled || value <= min) return;

        onChange?.(Math.max(min, value - step));
    };

    // 수량 증가
    const handleIncrease = () => {
        if (disabled || value >= max) return;
        onChange?.(Math.min(max, value + step));
    };

    return (
        <div className="quantity-control">

            {/* 라벨 */}
            {label && (<span className="quantity-label">{label}</span>)}

            {/* 수량 증감 영역 */}
            <div className={`quantity-box ${disabled ? "disabled" : ""}`} style={{width,height,backgroundColor,color,border,borderRadius,fontSize}} role="group" aria-label={label || "수량"}>
                {/* 수량 감소 */}
                <button type="button" className="quantity-btn minus" onClick={handleDecrease} disabled={disabled || value <= min} aria-label="수량 감소">
                    <span />
                </button>

                {/* 현재 수량 */}
                <span className="quantity-value" aria-live="polite">{value}</span>

                {/* 수량 증가 */}
                <button type="button" className="quantity-btn plus" onClick={handleIncrease} disabled={disabled || value >= max} aria-label="수량 증가">
                    <span />
                </button>

            </div>

        </div>
    );
};

export default QuantityControl;