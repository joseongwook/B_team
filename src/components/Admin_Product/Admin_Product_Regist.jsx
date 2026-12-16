import React, { useEffect, useState } from 'react';
import "../styles/admin_product_regist.scss";
import RoketG from '../../assets/images/orange_rocket.svg';
import Roket from '../../assets/images/rocket.svg';
import RoketF from '../../assets/images/rocket_fresh.svg';
import Toggle from "../Common/Toggle";
import ImageUpload from "../Common/ImageUpload";
import MultiImageUpload from "../Common/MultiImageUpload";
import CategorySelect from "../Common/CategorySelect";
import ProductNotice from "./Admin_Product_Notice";
import AdminProductOption from "./Admin_Product_Option";

import categoryData from "./category.json";


const CATEGORY_FILTERS = {
    패션: ["소재", "색상", "사이즈","성별"],
    리빙: ["소재", "색상", "크기/규격"],
    식품: ["원산지", "보관방법", "중량 (kg)"],
    디지털: ["모델명", "색상"],
    모빌리티: ["적용 차종/모델", "규격"],
    취미: ["소재", "색상", "규격"],
    패밀리: ["대상 연령", "소재", "크기"],
};

const getCategoryFilterFields = (leafCategory, rootCategory) => {
    if (leafCategory.category_name === "과일") {
        return ["원산지", "당도 (°Bx)", "중량 (kg)", "크기/규격"];
    }

    return CATEGORY_FILTERS[rootCategory.category_name] || ["브랜드", "소재", "색상"];
};

const parsePrice = value => {
    const price = Number(value.replace(/,/g, "").trim());
    return Number.isFinite(price) ? price : 0;
};

const calculateDiscount = (originalPrice, sellingPrice) => (
    originalPrice > 0 && sellingPrice > 0 ? Math.round((1 - sellingPrice / originalPrice) * 100) : 0
);

function AdminProductRegist() {
    const [adminoption, setAdminoption] = useState(false);
    const [productOptions, setProductOptions] = useState([]);
    const [selectedOptionIds, setSelectedOptionIds] = useState([]);
    const [isActive, setIsActive] = useState(false);
    const [isNormalSaleActive, setIsNormalSaleActive] = useState(false);
    const [isFlashSaleActive, setIsFlashSaleActive] = useState(false);


    const [productName, setProductName] = useState("");

    const [originalPrice, setOriginalPrice] = useState("");
    const [sellingPrice, setSellingPrice] = useState("");
    const [normalSellingPrice, setNormalSellingPrice] = useState("");
    const [flashSellingPrice, setFlashSellingPrice] = useState("");

    const sellingDiscount = calculateDiscount(parsePrice(originalPrice), parsePrice(sellingPrice));
    const normalSellingDiscount = calculateDiscount(parsePrice(originalPrice), parsePrice(normalSellingPrice));
    const flashSellingDiscount = calculateDiscount(parsePrice(originalPrice), parsePrice(flashSellingPrice));

    const [thumnailImage, setThumnailImage] = useState(null);
    const [thumbnailPreview, setThumbnailPreview] = useState("");
    const [mainImage, setMainImage] = useState([]);
    const [subImage, setSubImage] = useState([]);
    const [detailImages, setDetailImages] = useState([]);
    const [category, setCategory] = useState([]);
    const [categoryFilterValues, setCategoryFilterValues] = useState({});

    const [productNotice, setProductNotice] = useState([{
            id: "initial-1",
            title: "",
            content: "",},]);
    // const handleSubmit = () => {
    //     console.log(productNotice);
    // };

    //Live Preview(미리보기)
    useEffect(() => {
        if (!thumnailImage) {
            setThumbnailPreview("");
            return;
        }

        if (typeof thumnailImage === "string") {
            setThumbnailPreview(thumnailImage);
            return;
        }

        const previewUrl = URL.createObjectURL(thumnailImage);
        setThumbnailPreview(previewUrl);

        return () => URL.revokeObjectURL(previewUrl);
    }, [thumnailImage]);

    //카테고리선택
    const selectedLeafCategory = category.length === 3
        ? categoryData.find(item => item.category_id === category[2])
        : null;
    const selectedMiddleCategory = selectedLeafCategory
        ? categoryData.find(item => item.category_id === selectedLeafCategory.high_category)
        : null;
    const selectedRootCategory = selectedMiddleCategory
        ? categoryData.find(item => item.category_id === selectedMiddleCategory.high_category)
        : null;
    const categoryFilterFields = selectedLeafCategory && selectedRootCategory
        ? getCategoryFilterFields(selectedLeafCategory, selectedRootCategory)
        : [];
    const deleteSelectedOptions = () => {
        setProductOptions((current) => {
            const removedDefault = current.some((option) => (
                selectedOptionIds.includes(option.id) && option.type === "DIRECT" && option.isDefault
            ));
            const remainingOptions = current.filter((option) => !selectedOptionIds.includes(option.id));
            if (!removedDefault || remainingOptions.some((option) => option.type === "DIRECT" && option.isDefault)) {
                return remainingOptions;
            }

            const nextDefault = remainingOptions.find((option) => option.type === "DIRECT");
            return remainingOptions.map((option) => (
                option.id === nextDefault?.id ? { ...option, isDefault: true } : option
            ));
        });
        setSelectedOptionIds([]);
    };

    return (
        <div className="admin_product_regist">
            {adminoption && (
                <AdminProductOption
                    existingOptions={productOptions}
                    onClose={() => setAdminoption(false)}
                    onSave={(options) => {
                        setProductOptions(options);
                        setAdminoption(false);
                    }}
                />
            )}

            <section className="admin_product_regist_title">
                <div className="admin_product_regist_title_left">
                    <h2>상품등록</h2>
                    <p>상품의 판매&middot;카테고리&middot;가격&middot;재고&middot;노출 상태를 조회하고 필요한 상품을 수정합니다.</p>
                </div>
                <div className="admin_product_regist_title_right">
                    <input type="button" value="상품등록" className="admin_product_regist_title_btn"/>
                </div>
            </section>
            <section className="admin_product_regist_flow">
                <ul>
                    <li><span className="flow_round ch">1</span><span>상품 정보</span></li>
                    <li className="middel-line"></li>
                    <li><span className="flow_round gr">2</span><span>판매&middot;배송</span></li>
                    <li className="middel-line"></li>
                    <li><span className="flow_round gr">3</span><span>이미지&middot;상세정보</span></li>
                    <li className="middel-line"></li>
                    <li><span className="flow_round gr">4</span><span>고시&middot;등록</span></li>
                </ul>
            </section>
            <section className="admin_product_regist_content">
                <div className="admin_product_regist_content_top">
                    <div className="admin_product_regist_content_top_left">
                        <article className="base">
                            <div className="base_title">
                                <div className="base_title_left">
                                    <h3 className="titleH3">01 상품 기본정보</h3>
                                    <p className="titleP">상품명&middot;상품번호&middot;카테고리&middot;브랜드</p>
                                </div>
                                <div className="base_title_right">
                                    <Toggle position="left" name="rocketYn" checked={isActive} onChange={(e) => setIsActive(e.target.checked)}>
                                        <img src={RoketG} alt="로켓그로스아이콘"/>
                                        <span>로켓그로스</span>
                                    </Toggle>
                                </div>
                            </div>
                            <div className="base_form">
                                <div className="form-group1">
                                    <p>상품명 <span className="required">*</span></p>
                                    <input type="text" name="product_name" placeholder="상품명을 입력하세요." className="product_name" value={productName} onChange={e => setProductName(e.target.value)}/>
                                </div>
                                <div className="form-group2">
                                    <div className="form-group2-left">
                                        <p>상품번호 <span className="required">*</span></p>
                                        <input type="text" placeholder="상품번호를 입력하세요."/>
                                    </div>
                                    <div className="form-group2-right">
                                        <p>브랜드 / 제조사</p>
                                        <input type="text" placeholder="상품번호를 입력하세요."/>
                                    </div>
                                </div>
                                <div className="form-group3">
                                    <CategorySelect categories={categoryData} value={category} onChange={setCategory} depth={3} labels={["대분류","중분류","소분류"]} titles={["1Depth 카테고리","2Depth 카테고리","3Depth 카테고리"]} width="310px" height="52px" gap="25px"/>
                                </div>
                            </div>
                        </article>
                        <article className="salesInfo">
                            <div className="salesInfo_title">
                                <h3 className="titleH3">02 상품 기본정보</h3>
                                <p className="titleP">상품명&middot;상품번호&middot;카테고리&middot;브랜드</p>
                            </div>
                            <div className="salesInfo_form">
                                <div className="form-group1">
                                    <div className="form-group1-left">
                                        <p>정가 <span className="required">*</span></p>
                                        <input type="text" id="original_price" placeholder="정가를 입력하세요." value={originalPrice} onChange={e => setOriginalPrice(e.target.value)}/>
                                    </div>
                                    <div className="form-group1-center">
                                        <p>실제 판매가 <span className="required">*</span></p>
                                        <input type="text" id="selling_price" placeholder="판매가를 입력하세요." value={sellingPrice} onChange={e => setSellingPrice(e.target.value)}/>
                                    </div>
                                    <div className="form-group1-right">
                                        <p>자동계산 할인율</p>
                                        <input type="text" id="price_discount" placeholder="할인율(%)" value={sellingDiscount} readOnly/>
                                    </div>
                                </div>
                                <div className="form-group2">
                                    <div className="form-group2-left">
                                        <p>재고/수량 <span className="required">*</span></p>
                                        <input type="text" placeholder="수량을 입력하세요."/>
                                    </div>
                                    <div className="form-group2-right">
                                        <p>배송지 주소 <span className="required">*</span></p>
                                        <input type="text" placeholder="배송지를 입력하세요."/>
                                    </div>
                                </div>
                                <div className="form-group3">
                                    <p>교환&middot;반품주소 <span className="required">*</span></p>
                                    <input type="text" placeholder="반품받을 주소를 입력하세요."/>
                                </div>
                            </div>
                        </article>
                        <article className="sale">
                            <div className="normalSale">
                                <div className="normalSale_title">
                                    <div className="normalSale_title_left">
                                        <h3 className="titleH3">03 일반 세일</h3>
                                        <p className="titleP">기간세일 정보를 입력합니다.</p>
                                    </div>
                                    <div className="normalSale_title_right">
                                        <Toggle position="right" name="normalSaleYn" checked={isNormalSaleActive} onChange={(e) => setIsNormalSaleActive(e.target.checked)}/>
                                    </div>
                                </div>
                                <div className="normalSale_form">
                                    <div className="form-group1">
                                        <div className="form-group1-left">
                                            <p>실제 판매가 <span className="required">*</span></p>
                                            <input type="text" id="normal_selling_price" placeholder="수량을 입력하세요." value={normalSellingPrice} onChange={e => setNormalSellingPrice(e.target.value)}/>
                                        </div>
                                        <div className="form-group1-right">
                                            <p>자동계산 할인율 <span className="required">*</span></p>
                                            <input type="text" id="normal_discount" value={normalSellingDiscount} placeholder="할인율(%)" readOnly/>
                                        </div>
                                    </div>
                                    <div className="form-group2">
                                        <div className="form-group2-left">
                                            <p>시작 일시 <span className="required">*</span></p>
                                            <input type="text" placeholder="수량을 입력하세요."/>
                                        </div>
                                        <div className="form-group2-right">
                                            <p>종료 일시 <span className="required">*</span></p>
                                            <input type="text" placeholder="배송지를 입력하세요."/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flashSale">
                                <div className="flashSale_title">
                                    <div className="flashSale_title_left">
                                        <h3 className="titleH3">04 반짝 세일</h3>
                                        <p className="titleP">기간세일 정보를 입력합니다.</p>
                                    </div>
                                    <div className="flashSale_title_right">
                                        <Toggle position="left" name="flashSaleYn" checked={isFlashSaleActive} onChange={(e) => setIsFlashSaleActive(e.target.checked)}/>
                                    </div>
                                </div>
                                <div className="flashSale_form">
                                    <div className="form-group1">
                                        <div className="form-group1-left">
                                            <p>실제 판매가 <span className="required">*</span></p>
                                            <input type="text" id="flash_selling_price" placeholder="실제판매가를 입력하세요." value={flashSellingPrice} onChange={e => setFlashSellingPrice(e.target.value)}/>
                                        </div>
                                        <div className="form-group1-right">
                                            <p>자동계산 할인율 <span className="required">*</span></p>
                                            <input type="text" id="flash_discount" name="flash_discount" value={flashSellingDiscount} placeholder="할인율(%)" readOnly/>

                                        </div>
                                    </div>
                                    <div className="form-group2">
                                        <div className="form-group2-left">
                                            <p>시작 일시 <span className="required">*</span></p>
                                            <input type="text" placeholder="수량을 입력하세요."/>
                                        </div>
                                        <div className="form-group2-right">
                                            <p>종료 일시 <span className="required">*</span></p>
                                            <input type="text" placeholder="배송지를 입력하세요."/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </article>
                        <article className="categoryFilter">
                            <div className="categoryFilter_title">
                                <h3 className="titleH3">05 카테고리 상세정보&middot;검색 필터</h3>
                                <p className="titleP">선택한 카테고리에 맞춰 상품정보가 구성됩니다.</p>
                            </div>
                            <div className="categoryFilter_form">
                                <div className="form-group1">
                                    <div className="form-group1-left">
                                        <p>검색 키워드 <span className="required">*</span></p>
                                        <input type="text" placeholder="검색키워드를 설정하세요. 구분기호 : | ( 예: 티셔츠|빨간색|언더웨어)"/>
                                    </div>
                                </div>
                                <div className="form-group2">
                                {!selectedLeafCategory ? (
                                    <p className="categoryFilter_empty">3단계 카테고리를 선택하면 입력 항목이 표시됩니다.</p>
                                ) : (
                                    <>
                                        <div className="categoryFilter_fields">
                                            {categoryFilterFields.map(field => {
                                                const fieldKey = `${selectedLeafCategory.category_id}_${field}`;
                                                const inputType = field.includes("당도") || field.includes("중량")
                                                    ? "number"
                                                    : "text";
                                                return (
                                                    <div className="categoryFilter_field" key={fieldKey}>
                                                        <label htmlFor={`categoryFilter_${fieldKey}`}>{field}</label>
                                                        <input id={`categoryFilter_${fieldKey}`} name={`categoryFilter_${fieldKey}`} type={inputType} min={inputType === "number" ? "0" : undefined} step={field.includes("당도") ? "0.1" : "any"} placeholder={`${field} 입력`} value={categoryFilterValues[fieldKey] ?? ""} onChange={event => setCategoryFilterValues(current => ({...current, [fieldKey]: event.target.value,}))}/>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </>
                                )}
                                </div>
                            </div>
                        </article>
                    </div>
                    <div className="admin_product_regist_content_top_right">
                        <article className="admin_product_regist_content_top_right_top">
                            <div className="admin_product_regist_content_top_right_title">
                                <h3 className="titleH3">이미지 등록</h3>
                                <p className="titleP">썸네일&middot;대표이미지&middot;상세이미지</p>
                            </div>
                            <div className="admin_product_regist_content_top_right_img">
                                <div className="admin_product_regist_content_top_right_main">
                                    <ImageUpload label="THUMB IMG" width="151px" height="156px" value={thumnailImage} onChange={setThumnailImage} inputImageLabel={"이미지 사이즈: 250 X 250 px"}/>
                                </div>
                                <div className="admin_product_regist_content_top_right_main">
                                    <ImageUpload label="MAIN IMG" width="151px" height="156px" value={mainImage} onChange={setMainImage} inputImageLabel={"이미지 사이즈: 250 X 250 px"}/>
                                </div>
                                <div className="admin_product_regist_content_top_right_main">
                                    <MultiImageUpload name="subImage" label="SUB IMG" width="151px" height="156px" value={subImage} onChange={setSubImage} compact/>
                                </div>
                            </div>
                            <div className="admin_product_regist_content_top_right_detail">
                                <MultiImageUpload name="detailImages" label="DETAIL IMG" width="100%" height="250px" previewWidth="140px" previewHeight="180px" value={detailImages} onChange={setDetailImages} maxCount={10} maxSize={10}/>
                            </div>
                        </article>
                        <article className="livePreview">
                            <div className="livePreview_title">
                                <h3 className="titleH3">LIVE PREVIEW</h3>
                                <p className="titleP">고객에게 보이는 상품 정보를 확인합니다.</p>
                            </div>
                            <div className="livePreview_detail">
                                <div className="livePreview_detail_img">
                                    {thumbnailPreview && <img src={thumbnailPreview} alt="상품 썸네일 미리보기" className="thumnailImg"/>}
                                    {(isActive && thumbnailPreview && category[0] !== 3) && <img src={Roket} alt="" className="roketImg"/>}
                                    {(isActive && thumbnailPreview && category[0] === 3) && <img src={RoketF} alt="" className="roketImg"/>}
                                    {(isFlashSaleActive && flashSellingDiscount !== 0)?<strong className="dis">{flashSellingDiscount}<span className="per">%</span></strong>:((isNormalSaleActive && normalSellingDiscount !== 0)?<strong className="dis">{normalSellingDiscount}<span className="per">%</span></strong>:(sellingDiscount !== 0?<strong className="dis">{sellingDiscount}<span className="per">%</span></strong>:""))}
                                </div>
                                <div className="livePreview_info">
                                    <ul>
                                        <li className="livePreview_info_title"><span>{productName}</span></li>
                                        <li>{(isFlashSaleActive && flashSellingDiscount !== 0) || (isNormalSaleActive && normalSellingDiscount !== 0) || sellingDiscount !== 0 ? <span className="livePreview_info_originalPrice">{originalPrice}원</span> : ""}</li>
                                        <li>{(isFlashSaleActive && flashSellingDiscount !== 0)?<span className="discount">{flashSellingDiscount}%</span>:((isNormalSaleActive && normalSellingDiscount !== 0)?<span className="discount">{normalSellingDiscount}%</span>:(sellingDiscount !== 0?<span className="discount">{sellingDiscount}%</span>:""))}
                                            <strong>{isFlashSaleActive? <span className="price">{flashSellingPrice}</span>:(isNormalSaleActive?<span className="price">{normalSellingPrice}</span>:<span className="price">{sellingPrice}</span>)}
                                                {(sellingPrice || normalSellingPrice || flashSellingPrice) && "원"}
                                            </strong>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </article>
                        <article className="Confirmation">
                            <div className="Confirmation_title">
                                <h3 className="titleH3">등록전 확인사항</h3>
                                <p className="titleP">필수 항목을 검토한 뒤 저장합니다.</p>
                            </div>
                            <div className="Confirmation_item">
                                <div className="Confirmation_item_list">
                                    <ul>
                                        <li><input type="checkbox"/> 상품명&middot;상품번호&middot;카테고리</li>
                                        <li><input type="checkbox"/> 정가&middot;판매가&middot;재고</li>
                                        <li><input type="checkbox"/> 배송출발지&middot;교환/반품주소</li>
                                        <li><input type="checkbox"/> 브랜드/제조사</li>
                                        <li><input type="checkbox"/> 대표&middot;상세이미지</li>
                                        <li><input type="checkbox"/> 판매&middot;노출상태</li>
                                    </ul>
                                </div>
                                <div className="Confirmation_item_btn">
                                    <input type="button" value="임시저장" className="Confirmation_item_btn_save"/>
                                    <input type="button" value="상품등록" className="Confirmation_item_btn_regist"/>
                                </div>
                            </div>
                        </article>
                    </div>
                </div>
                <div className="admin_product_regist_content_bottom">
                    <article className="option">
                        <div className="option_title">
                            <h3 className="titleH3">06 옵션</h3>
                            <p className="titleP">상품정보 옵션을 추가 구성합니다.</p>
                        </div>
                        <div className="option_btn_div">
                            <input
                                type="button"
                                value="옵션삭제"
                                className="option_btn"
                                onClick={deleteSelectedOptions}
                                disabled={selectedOptionIds.length === 0}
                            />
                            <input type="button" value="옵션추가" className="option_btn" onClick={()=> setAdminoption(true)}/>
                        </div>
                        <div className="option_form">
                            {productOptions.length === 0 ? (
                                <p className="product_option_empty">등록된 옵션이 없습니다.</p>
                            ) : (
                                <ul className="product_option_list">
                                    {productOptions.map((option) => (
                                        <li key={option.id}>
                                            <input
                                                type="checkbox"
                                                checked={selectedOptionIds.includes(option.id)}
                                                onChange={(event) => {
                                                    setSelectedOptionIds((current) => (
                                                        event.target.checked
                                                            ? [...current, option.id]
                                                            : current.filter((id) => id !== option.id)
                                                    ));
                                                }}
                                                aria-label={`${option.optionName} 선택`}
                                            />
                                            <span className="product_option_badge">
                                                {option.type === "DIRECT" ? "직접 SKU" : "상품 연결"}
                                            </span>
                                            <strong>{option.optionName}</strong>
                                            <span>
                                                {option.type === "DIRECT"
                                                    ? `재고 ${option.stockQty}개${option.isDefault ? " · 기본 옵션" : ""}`
                                                    : `상품번호 ${option.linkedProductId} · 연결 상품 재고 사용`}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </article>
                    <article className="productNotice">
                        <div className="productNotice_title">
                            <h3 className="titleH3">07 상품정보 및 고시 등록</h3>
                            <p className="titleP">상품의 주요 정보 및 고시 항목을 확인합니다.</p>
                        </div>
                        <div className="AdminProductNotice_form">
                            <ProductNotice value={productNotice} onChange={setProductNotice} width="100%" height="45px" backgroundColor="#ffffff" titlePlaceholder="항목명" contentPlaceholder="상품정보를 입력해주세요."/>
                        </div>
                    </article>
                    <article className="status">
                        <div className="status_title">
                            <h3 className="titleH3">08 상품 판매 &middot; 노출 상태</h3>
                            <p className="titleP">등록 직후 판매·노출 여부를 정합니다.</p>
                        </div>
                        <div className="status_content">
                            <div className="form-group">
                                <div className="form-group-left">
                                    <p>판매상태 <span className="required">*</span></p>
                                    <div className="status_div">
                                        <input type="radio" name="status" id="status1" />
                                        <label htmlFor="status1" className="status_btn">판매중</label>
                                        <input type="radio" name="status" id="status2" />
                                        <label htmlFor="status2" className="status_btn">판매중지</label>
                                        <input type="radio" name="status" id="status3" />
                                        <label htmlFor="status3" className="status_btn">품절</label>
                                    </div>
                                </div>
                                <div className="form-group-right">
                                    <p>노출 여부 <span className="required">*</span></p>
                                    <div className="view_div">
                                        <input type="radio" name="view" id="view1" />
                                        <label htmlFor="view1" className="view_btn">노출</label>
                                        <input type="radio" name="view" id="view2" />
                                        <label htmlFor="view2" className="view_btn">숨김</label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="status_bottom">
                            <span>운영 정책 : 판매 상태와 고객 노출 상태는 별도로 지정하며, 관리자 이력이 기록됩니다.</span>
                        </div>
                    </article>
                </div>
            </section>
        </div>
    );
}

export default AdminProductRegist;