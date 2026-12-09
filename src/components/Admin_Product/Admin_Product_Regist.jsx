import React, { useEffect, useState } from 'react';
import "../styles/admin_product_regist.scss";
import RoketG from '../../assets/images/orange_rocket.svg';
import Roket from '../../assets/images/rocket.svg';
import Toggle from "../Common/Toggle";
import ImageUpload from "../Common/ImageUpload";
import MultiImageUpload from "../Common/MultiImageUpload";
import CategorySelect from "../Common/CategorySelect";
import QuantityControl from "../Common/QuantityControl";
import categoryData from "./category.json";

const CATEGORY_FILTERS = {
    패션: ["소재", "색상", "사이즈"],
    리빙: ["소재", "색상", "크기/규격"],
    식품: ["원산지", "보관방법", "중량 (kg)"],
    디지털: ["브랜드", "모델명", "색상"],
    모빌리티: ["브랜드", "적용 차종/모델", "규격"],
    취미: ["소재", "색상", "규격"],
    패밀리: ["대상 연령", "소재", "크기"],
};

const getCategoryFilterFields = (leafCategory, rootCategory) => {
    if (leafCategory.category_name.includes("언더웨어")) {
        return ["소재", "색상", "사이즈", "성별"];
    }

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
    originalPrice > 0 && sellingPrice > 0 ? ((1 - sellingPrice / originalPrice) * 100) : "0"
);

function AdminProductRegist() {
    const [isActive, setIsActive] = useState(false);
    const [isNormalSaleActive, setIsNormalSaleActive] = useState(false);
    const [isFlashSaleActive, setIsFlashSaleActive] = useState(false);
    const [originalPrice, setOriginalPrice] = useState("");
    const [sellingPrice, setSellingPrice] = useState("");
    const [normalSellingPrice, setNormalSellingPrice] = useState("");
    const [flashSellingPrice, setFlashSellingPrice] = useState("");

    const [isTest, setIsTest] = useState(0);

    const sellingDiscount = calculateDiscount(parsePrice(originalPrice), parsePrice(sellingPrice));
    const normalSellingDiscount = calculateDiscount(parsePrice(originalPrice), parsePrice(normalSellingPrice));
    const flashSellingDiscount = calculateDiscount(parsePrice(originalPrice), parsePrice(flashSellingPrice));

    const [thumnailImage, setThumnailImage] = useState(null);
    const [thumbnailPreview, setThumbnailPreview] = useState("");
    const [mainImage, setMainImage] = useState(null);
    const [subImage, setSubImage] = useState(null);
    const [detailImages, setDetailImages] = useState([]);
    const [category, setCategory] = useState([]);
    const [categoryFilterValues, setCategoryFilterValues] = useState({});

    const [quantity, setQuantity] = useState(1);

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

    return (
        <>
            <section className="admin_product_regist_title">
                <div className="admin_product_regist_title_left">
                    <h2>상품등록</h2>
                    <p>상품의 판매&middot;카테고리&middot;가격&middot;재고&middot;노출 상태를 조회하고 필요한 상품을 수정합니다.</p>
                </div>
                <div className="admin_product_regist_title_right">
                    <input type="button" value="상품등록" className="admin_product_regist_title_btn"/>
                    <QuantityControl
                        value={quantity}
                        onChange={setQuantity}
                        width="120px"
                        height="36px"
                        backgroundColor="#f5f5f5"
                        color="#333333"
                        border="1px solid #dddddd"
                        borderRadius="5px"
                        fontSize="14px" />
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
                                    <input type="text" placeholder="상품명을 입력하세요." className="product_name"/>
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
                                    <CategorySelect
                                        categories={categoryData}
                                        value={category}
                                        onChange={setCategory}
                                        depth={3}
                                        labels={["대분류","중분류","소분류"]}
                                        titles={["1Depth 카테고리","2Depth 카테고리","3Depth 카테고리"]}
                                        width="310px"
                                        height="52px"
                                        gap="25px"
                                    />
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
                                                        <input
                                                            id={`categoryFilter_${fieldKey}`}
                                                            name={`categoryFilter_${fieldKey}`}
                                                            type={inputType}
                                                            min={inputType === "number" ? "0" : undefined}
                                                            step={field.includes("당도") ? "0.1" : "any"}
                                                            placeholder={`${field} 입력`}
                                                            value={categoryFilterValues[fieldKey] ?? ""}
                                                            onChange={event => setCategoryFilterValues(current => ({
                                                                ...current,
                                                                [fieldKey]: event.target.value,
                                                            }))}
                                                        />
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
                                    <ImageUpload label="THUMB IMG" width="151px" height="156px" value={thumnailImage} onChange={setThumnailImage}/>
                                </div>
                                <div className="admin_product_regist_content_top_right_main">
                                    <ImageUpload label="THUMB IMG" width="151px" height="156px" value={mainImage} onChange={setMainImage}/>
                                </div>
                                <div className="admin_product_regist_content_top_right_main">
                                    <ImageUpload label="THUMB IMG" width="151px" height="156px" value={subImage} onChange={setSubImage}/>
                                </div>
                            </div>
                            <div className="admin_product_regist_content_top_right_detail">
                                <MultiImageUpload
                                    name="detailImages"
                                    label="DETAIL IMG"
                                    width="100%"
                                    height="250px"
                                    previewWidth="140px"
                                    previewHeight="180px"
                                    value={detailImages}
                                    onChange={setDetailImages}
                                    maxCount={10}
                                    maxSize={10}
                                />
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
                                    {(isActive&&thumbnailPreview) && <img src={Roket} alt="" className="roketImg"/>}
                                    {(isFlashSaleActive && flashSellingDiscount !== 0)?<strong className="dis">{flashSellingDiscount}<span className="per">%</span></strong>:((isNormalSaleActive && normalSellingDiscount !== 0)?<strong className="dis">{normalSellingDiscount}<span className="per">%</span></strong>:(sellingDiscount !== 0?<strong className="dis">{sellingDiscount}<span className="per">%</span></strong>:""))}
                                </div>
                                <div className="livePreview_info">
                                    <p>{(isFlashSaleActive && flashSellingDiscount !== 0) || (isNormalSaleActive && normalSellingDiscount !== 0) || sellingDiscount !== 0 ? <span>{originalPrice}</span> : ""}</p>
                                    <p>{(isFlashSaleActive && flashSellingDiscount !== 0)?<span>{flashSellingDiscount}%</span>:((isNormalSaleActive && normalSellingDiscount !== 0)?<span>{normalSellingDiscount}%</span>:(sellingDiscount !== 0?<span>{sellingDiscount}%</span>:""))}</p>
                                    <p>{(isFlashSaleActive && flashSellingDiscount !== 0)?<span>{flashSellingPrice}</span>:((isNormalSaleActive && normalSellingDiscount !== 0)?<span>{normalSellingPrice}</span>:(sellingDiscount !== 0?<span>{sellingPrice}</span>:""))}</p>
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
                    </article>
                </div>
            </section>


        </>
    );
}

export default AdminProductRegist;