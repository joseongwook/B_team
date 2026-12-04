import './Toggle.scss';

// 사용법
/*
import Toggle from "../Common/Toggle";

const [isActive, setIsActive] = useState(false);

<Toggle position="left" name="rocketYn" checked={isActive} onChange={(e) => setIsActive(e.target.checked)}/>
 */
const Toggle = ({ children, position = 'right', ...props }) => {
    return (
        <label className={`toggle-wrap ${position}`}>
            <input
                type="checkbox"
                className="toggle"
                {...props}
            />
            <span className="toggle-label">
        {children}
      </span>
        </label>
    );
};

export default Toggle;