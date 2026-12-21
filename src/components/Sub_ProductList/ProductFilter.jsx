import React, { useEffect, useState } from 'react';

const MIN_LIMIT = 0;
const MAX_LIMIT = 100000;
const STEP = 1000;

function ProductFilter({
  filters = [],
  isLoading = false,
  error = '',
  selectedFilters = [],
  onToggleFilter,
}) {
  const [openFilterName, setOpenFilterName] = useState('');
  const [minVal, setMinVal] = useState(MIN_LIMIT);
  const [maxVal, setMaxVal] = useState(MAX_LIMIT);

  useEffect(() => {
    if (filters.length > 0) setOpenFilterName(filters[0].name);
    else setOpenFilterName('');
  }, [filters]);

  const formatNumber = number => Number(number).toLocaleString('ko-KR');
  const parseNumber = value => {
    const cleaned = String(value).replace(/[^0-9]/g, '');
    return cleaned === '' ? 0 : Number(cleaned);
  };

  const handlePriceApply = event => {
    event.preventDefault();
    onToggleFilter?.({
      id: 'price-range',
      label: `${formatNumber(minVal)} ~ ${formatNumber(maxVal)}원`,
      group: '가격',
      min: minVal,
      max: maxVal,
    });
  };

  const minPercent = ((minVal - MIN_LIMIT) / (MAX_LIMIT - MIN_LIMIT)) * 100;
  const maxPercent = ((maxVal - MIN_LIMIT) / (MAX_LIMIT - MIN_LIMIT)) * 100;

  return (
    <div className="bottom_L">
      <div className="filter product_filter">
        <p className="filter_main_title">필터</p>
        <div className="filter_box">
          {isLoading ? (
            <p className="filter_empty">필터를 불러오는 중입니다.</p>
          ) : error ? (
            <p className="filter_empty">{error}</p>
          ) : (
            <dl>
              <dt className="blind">필터</dt>
              <div className={`filter_group ${openFilterName === '가격' ? 'is-open' : ''}`}>
                <dd
                  className={`filter_heading ${openFilterName === '가격' ? 'active' : ''}`}
                  onClick={() => setOpenFilterName(current => current === '가격' ? '' : '가격')}
                >
                  <span className="heading_text">가격</span>
                  <span className="toggle_icon">{openFilterName === '가격' ? '−' : '+'}</span>
                </dd>
                {openFilterName === '가격' && (
                  <div className="filter_detail">
                    <form className="price_filter_form" onSubmit={handlePriceApply}>
                      <p className="price_label">금액대</p>
                      <div className="price_inputs">
                        <input
                          type="text"
                          className="price_input"
                          value={formatNumber(minVal)}
                          onChange={event => setMinVal(Math.min(parseNumber(event.target.value), maxVal))}
                          aria-label="최소 금액"
                        />
                        <span className="tilde">~</span>
                        <input
                          type="text"
                          className="price_input"
                          value={formatNumber(maxVal)}
                          onChange={event => setMaxVal(Math.max(parseNumber(event.target.value), minVal))}
                          aria-label="최대 금액"
                        />
                      </div>
                      <div className="range_slider_wrap">
                        <div className="slider_track">
                          <div
                            className="slider_range_active"
                            style={{
                              left: `${minPercent}%`,
                              width: `${Math.max(0, maxPercent - minPercent)}%`,
                            }}
                          />
                        </div>
                        <input
                          type="range"
                          className="range_input range_min"
                          min={MIN_LIMIT}
                          max={MAX_LIMIT}
                          step={STEP}
                          value={minVal}
                          onChange={event => setMinVal(Math.min(Number(event.target.value), maxVal - STEP))}
                          aria-label="최소 금액 슬라이더"
                        />
                        <input
                          type="range"
                          className="range_input range_max"
                          min={MIN_LIMIT}
                          max={MAX_LIMIT}
                          step={STEP}
                          value={maxVal}
                          onChange={event => setMaxVal(Math.max(Number(event.target.value), minVal + STEP))}
                          aria-label="최대 금액 슬라이더"
                        />
                      </div>
                      <button type="submit" className="price_apply_btn">적용</button>
                    </form>
                  </div>
                )}
              </div>
              {filters.map(filter => {
                const isOpen = openFilterName === filter.name;
                return (
                  <div key={filter.id} className={`filter_group ${isOpen ? 'is-open' : ''}`}>
                    <dd
                      className={`filter_heading ${isOpen ? 'active' : ''}`}
                      onClick={() => setOpenFilterName(current => current === filter.name ? '' : filter.name)}
                    >
                      <span className="heading_text">{filter.name}</span>
                      <span className="toggle_icon">{isOpen ? '−' : '+'}</span>
                    </dd>
                    {isOpen && (
                      <div className="filter_detail">
                        {filter.options.length ? (
                          <ul className="filter_option_list">
                            {filter.options.map(option => {
                              const itemId = `${filter.id}-${option.id}`;
                              const isChecked = selectedFilters.some(item => item.id === itemId);
                              return (
                                <li key={itemId} className="filter_option_item">
                                  <label>
                                    <input
                                      type={filter.type === 'RADIO' ? 'radio' : 'checkbox'}
                                      name={`filter-${filter.id}`}
                                      checked={isChecked}
                                      onChange={() => onToggleFilter?.({
                                        id: itemId,
                                        label: option.label,
                                        group: filter.name,
                                        filterId: filter.id,
                                        filterType: filter.type,
                                        optionId: option.id,
                                        value: option.label,
                                      })}
                                    />
                                    <span>{option.label}</span>
                                  </label>
                                </li>
                              );
                            })}
                          </ul>
                        ) : (
                          <p className="filter_empty">선택 가능한 필터값이 없습니다.</p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </dl>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductFilter;
