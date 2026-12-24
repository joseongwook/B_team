// [역할] 켜짐과 꺼짐을 선택하는 스위치입니다.
// [흐름] 현재 상태와 입력 가능 여부에 따라 버튼 모양과 동작을 정합니다.

import './Toggle.scss';

const Toggle = ({ children, position = 'right', ...props }) => {
    return (
        <label className={`toggle-wrap ${position}`}>
            <input type="checkbox" className="toggle" {...props}/>
            <span className="toggle-label">{children}</span>
        </label>
    );
};

export default Toggle;