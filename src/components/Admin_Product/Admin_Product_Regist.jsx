// [역할] 상품 등록에 필요한 분류, 가격, 이미지, 옵션을 입력받습니다.
// [흐름] 입력값을 화면에서 관리하다가 submitProduct에서 저장 방식에 맞춰 서버로 보냅니다.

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
import apiClient from "../../apiClient";
import { useNavigate, useParams } from "react-router";

const parsePrice = value => {
    const price = Number(value.replace(/,/g, "").trim());
    return Number.isFinite(price) ? price : 0;
};

const calculateDiscount = (originalPrice, sellingPrice) => (
    originalPrice > 0 && sellingPrice > 0 ? Math.round((1 - sellingPrice / originalPrice) * 100) : 0
);

const isRatingFilter = filterName => filterName.includes("평점");
const isDiscountFilter = filterName => filterName.includes("할인율") || filterName.includes("할인률");

const getNumericOption = (options, value) => {
    const numericValue = Number(value);
    if (!Number.isFinite(numericValue)) return "";

    const parsedOptions = options.map(option => {
        const label = option.option_name;
        const numbers = (label.match(/\d+(?:\.\d+)?/g) || []).map(Number);
        const isRange = /~|～|〜|부터.*까지|[-–—]/.test(label) && numbers.length >= 2;
        return { label, numbers, isRange };
    });

    const range = parsedOptions.find(option => (
        option.isRange
        && numericValue >= option.numbers[0]
        && numericValue < option.numbers[1]
    ));
    if (range) return range.label;

    const exact = parsedOptions.find(option => (
        !option.isRange
        && option.numbers.length === 1
        && numericValue === option.numbers[0]
    ));
    if (exact) return exact.label;

    const lowerBounds = parsedOptions.filter(option => (
        !option.isRange
        && option.numbers.length === 1
        && /이상|초과|부터|>=|≥/.test(option.label)
        && (option.label.includes("초과") || /(^|[^<])>(?![=])/.test(option.label)
            ? numericValue > option.numbers[0]
            : numericValue >= option.numbers[0])
    )).sort((left, right) => right.numbers[0] - left.numbers[0]);
    if (lowerBounds.length) return lowerBounds[0].label;

    const upperBounds = parsedOptions.filter(option => (
        !option.isRange
        && option.numbers.length === 1
        && /이하|미만|<=|≤/.test(option.label)
        && (option.label.includes("미만") || /(^|[^>])<(?![=])/.test(option.label)
            ? numericValue < option.numbers[0]
            : numericValue <= option.numbers[0])
    )).sort((left, right) => left.numbers[0] - right.numbers[0]);
    if (upperBounds.length) return upperBounds[0].label;

    return "";
};

const toDateTimeLocal = (value) => {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

function AdminProductRegist() {
    const { p_id: productId } = useParams();
    const navigate = useNavigate();
    const isEditMode = Boolean(productId);
    const [categories, setCategories] = useState([]);
    const [categoryFilterData, setCategoryFilterData] = useState({ categoryId: null, fields: [] });
    const [isLoadingCategoryFilters, setIsLoadingCategoryFilters] = useState(false);
    const [categoryFilterLoadError, setCategoryFilterLoadError] = useState("");
    const [isLoadingCategories, setIsLoadingCategories] = useState(true);
    const [categoryLoadError, setCategoryLoadError] = useState("");
    const [categoryReloadKey, setCategoryReloadKey] = useState(0);
    const [isLoadingProduct, setIsLoadingProduct] = useState(isEditMode);
    const [adminoption, setAdminoption] = useState(false);
    const [productOptions, setProductOptions] = useState([]);
    const [selectedOptionIds, setSelectedOptionIds] = useState([]);
    const [isActive, setIsActive] = useState(false);
    const [isNormalSaleActive, setIsNormalSaleActive] = useState(false);
    const [isFlashSaleActive, setIsFlashSaleActive] = useState(false);


    const [productName, setProductName] = useState("");
    const [productCode, setProductCode] = useState("");
    const [brandName, setBrandName] = useState("");
    const [stockQty, setStockQty] = useState("");
    const [shippingAddress, setShippingAddress] = useState("");
    const [returnAddress, setReturnAddress] = useState("");
    const [searchKeyword, setSearchKeyword] = useState("");
    const [normalStartAt, setNormalStartAt] = useState("");
    const [normalEndAt, setNormalEndAt] = useState("");
    const [flashStartAt, setFlashStartAt] = useState("");
    const [flashEndAt, setFlashEndAt] = useState("");
    const [statusCode, setStatusCode] = useState("ON_SALE");
    const [viewYn, setViewYn] = useState("Y");
    const [submitMessage, setSubmitMessage] = useState("");
    const [submitError, setSubmitError] = useState(null);
    const [productLoadError, setProductLoadError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [originalPrice, setOriginalPrice] = useState("");
    const [sellingPrice, setSellingPrice] = useState("");
    const [normalSellingPrice, setNormalSellingPrice] = useState("");
    const [flashSellingPrice, setFlashSellingPrice] = useState("");
    const [averageRating, setAverageRating] = useState(0);
    const [reviewCount, setReviewCount] = useState(0);

    const sellingDiscount = calculateDiscount(parsePrice(originalPrice), parsePrice(sellingPrice));
    const normalSellingDiscount = calculateDiscount(parsePrice(originalPrice), parsePrice(normalSellingPrice));
    const flashSellingDiscount = calculateDiscount(parsePrice(originalPrice), parsePrice(flashSellingPrice));
    const currentSellingPrice = isFlashSaleActive && flashSellingPrice !== ""
        ? flashSellingPrice
        : isNormalSaleActive && normalSellingPrice !== ""
            ? normalSellingPrice
            : sellingPrice;
    const currentSellingDiscount = calculateDiscount(
        parsePrice(originalPrice),
        parsePrice(currentSellingPrice)
    );
    const [thumnailImage, setThumnailImage] = useState(null);
    const [thumbnailPreview, setThumbnailPreview] = useState("");
    const [mainImage, setMainImage] = useState([]);
    const [subImage, setSubImage] = useState([]);
    const [detailImages, setDetailImages] = useState([]);
    const [category, setCategory] = useState([]);
    const [categoryFilterValues, setCategoryFilterValues] = useState({});
    const isLivePreviewReady = Boolean(
        productName.trim()
        && productCode.trim()
        && category[2]
        && thumbnailPreview
        && parsePrice(currentSellingPrice) > 0
    );

    const [productNotice, setProductNotice] = useState([{
            id: "initial-1",
            title: "",
            content: "",},]);
    const [existingImages, setExistingImages] = useState([]);

    useEffect(() => {
        const controller = new AbortController();
        setIsLoadingCategories(true);
        setCategoryLoadError("");

        apiClient.get("/api/adminProduct/categories", { signal: controller.signal })
            .then(({ data }) => {
                if (!Array.isArray(data)) {
                    throw new Error("카테고리 목록 응답 형식이 올바르지 않습니다.");
                }
                setCategories(data.map((item) => ({
                    ...item,
                    category_id: Number(item.category_id),
                    high_category: item.high_category == null ? null : Number(item.high_category),
                })));
            })
            .catch((error) => {
                if (controller.signal.aborted) return;
                console.error("카테고리 목록 조회 실패", error);
                setCategoryLoadError(error.response?.data?.message || "카테고리 목록을 불러오지 못했습니다.");
            })
            .finally(() => {
                if (!controller.signal.aborted) setIsLoadingCategories(false);
            });

        return () => controller.abort();
    }, [categoryReloadKey]);

    useEffect(() => {
        if (!productId || isLoadingCategories || categoryLoadError) return undefined;
        let isCurrent = true;
        setIsLoadingProduct(true);

        apiClient.get(`/api/adminProduct/detail/${productId}`)
            .then(({ data }) => {
                if (!isCurrent) return;
                const { product, images, options, linkedOptions, discounts, notices, filters } = data;
                const findImage = (type) => images.find((image) => image.image_type === type);
                const thumb = findImage("THUMB");
                const main = findImage("MAIN");
                setProductName(product.p_name || "");
                setProductCode(product.p_code || "");
                setBrandName(product.brand_name || product.manufacturer || "");
                setOriginalPrice(product.p_original_price == null ? "" : String(product.p_original_price));
                setSellingPrice(product.p_price == null ? "" : String(product.p_price));
                setStockQty(product.stock_qty == null ? "" : String(product.stock_qty));
                setAverageRating(Number(product.average_rating) || 0);
                setReviewCount(Number(product.review_count) || 0);
                setShippingAddress(product.p_address || "");
                setReturnAddress(product.return_address || "");
                setIsActive(product.rocket_growth_yn === "Y");
                setStatusCode(product.status_code === "DRAFT" ? "ON_SALE" : (product.status_code || "ON_SALE"));
                setViewYn(product.p_view_yn || "N");

                const leaf = categories.find((item) => item.category_id === Number(product.category_id));
                const middle = leaf && categories.find((item) => item.category_id === leaf.high_category);
                const root = middle && categories.find((item) => item.category_id === middle.high_category);
                setCategory([root?.category_id, middle?.category_id, leaf?.category_id].filter((id) => id !== undefined));

                const saleDiscount = discounts.find((discount) => discount.discount_type === "SALE" && discount.active_yn === "Y")
                    || discounts.find((discount) => discount.discount_type === "SALE");
                const flashDiscount = discounts.find((discount) => discount.discount_type === "SPECIAL" && discount.active_yn === "Y")
                    || discounts.find((discount) => discount.discount_type === "SPECIAL");
                setIsNormalSaleActive(Boolean(saleDiscount?.active_yn === "Y"));
                setNormalSellingPrice(saleDiscount?.discount_price == null ? "" : String(saleDiscount.discount_price));
                setNormalStartAt(toDateTimeLocal(saleDiscount?.start_at));
                setNormalEndAt(toDateTimeLocal(saleDiscount?.end_at));
                setIsFlashSaleActive(Boolean(flashDiscount?.active_yn === "Y"));
                setFlashSellingPrice(flashDiscount?.discount_price == null ? "" : String(flashDiscount.discount_price));
                setFlashStartAt(toDateTimeLocal(flashDiscount?.start_at));
                setFlashEndAt(toDateTimeLocal(flashDiscount?.end_at));

                setThumnailImage(thumb?.image_url || null);
                setMainImage(main?.image_url || null);
                setSubImage(images.filter((image) => image.image_type === "SUB").map((image) => image.image_url));
                setDetailImages(images.filter((image) => image.image_type === "DETAIL").map((image) => image.image_url));
                setExistingImages(images);
                setProductOptions([
                    ...options.map((option) => ({
                        id: `direct-${option.o_id}`,
                        optionId: option.o_id,
                        type: "DIRECT",
                        optionName: option.o_name,
                        skuCode: option.sku_code,
                        priceDelta: Number(option.price_delta || 0),
                        stockQty: Number(option.stock_qty || 0),
                        isDefault: option.is_default === "Y",
                    })),
                    ...linkedOptions.map((option) => ({
                        id: `linked-${option.link_id}`,
                        type: "LINKED",
                        optionName: option.option_label || option.linked_product_name,
                        linkedProductId: option.linked_p_id,
                        linkedOptionId: option.linked_o_id,
                    })),
                ]);
                setProductNotice(notices.length
                    ? notices.map((notice) => ({
                        id: notice.pi_id,
                        title: notice.pi_name || "",
                        content: notice.pi_desc || "",
                    }))
                    : []);
                if (leaf) {
                    const values = {};
                    filters.forEach((filter) => {
                        const fieldKey = `${leaf.category_id}_${filter.f_name}`;
                        const value = filter.numeric_value ?? filter.f_option ?? "";
                        values[fieldKey] = value;
                    });
                    setCategoryFilterValues(values);
                }
            })
            .catch((error) => {
                if (isCurrent) setProductLoadError(error.response?.data?.message || "상품 정보를 불러오지 못했습니다.");
            })
            .finally(() => {
                if (isCurrent) setIsLoadingProduct(false);
            });

        return () => {
            isCurrent = false;
        };
    }, [productId, categories, isLoadingCategories, categoryLoadError]);

    // [설명] Live Preview(미리보기)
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

    // [설명] 카테고리선택
    const selectedLeafCategory = category.length === 3
        ? categories.find(item => item.category_id === Number(category[2]))
        : null;
    const selectedLeafCategoryId = selectedLeafCategory?.category_id;
    const categoryFilterFields = selectedLeafCategory
        && categoryFilterData.categoryId === selectedLeafCategoryId
        ? categoryFilterData.fields
        : [];
    const getCategoryFilterValue = filter => {
        if (isRatingFilter(filter.filter_name)) {
            const rating = reviewCount > 0 ? averageRating : 0;
            return getNumericOption(filter.options, rating);
        }
        if (isDiscountFilter(filter.filter_name)) {
            return getNumericOption(filter.options, currentSellingDiscount);
        }
        return categoryFilterValues[`${selectedLeafCategoryId}_${filter.filter_name}`] ?? "";
    };

    useEffect(() => {
        if (!selectedLeafCategoryId) {
            setCategoryFilterData({ categoryId: null, fields: [] });
            setCategoryFilterLoadError("");
            setIsLoadingCategoryFilters(false);
            return undefined;
        }

        const controller = new AbortController();
        const categoryId = selectedLeafCategoryId;
        setCategoryFilterLoadError("");
        setIsLoadingCategoryFilters(true);

        apiClient.get(`/api/adminProduct/filters/${categoryId}`, { signal: controller.signal })
            .then(({ data }) => {
                if (!Array.isArray(data)) {
                    throw new Error("카테고리 필터 응답 형식이 올바르지 않습니다.");
                }
                setCategoryFilterData({
                    categoryId,
                    fields: data,
                });
            })
            .catch(error => {
                if (controller.signal.aborted) return;
                console.error("카테고리 필터 조회 실패", error);
                setCategoryFilterLoadError(error.response?.data?.message || "카테고리 필터를 불러오지 못했습니다.");
            })
            .finally(() => {
                if (!controller.signal.aborted) setIsLoadingCategoryFilters(false);
            });

        return () => controller.abort();
    }, [selectedLeafCategoryId]);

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

    const showSubmitError = (reason) => {
        setSubmitMessage("");
        setSubmitError(reason);
        window.alert(`${reason.title}\n원인: ${reason.cause}\n조치: ${reason.action}`);
    };

    const submitProduct = async (saveMode) => {
        if (isSubmitting) return;
        if (selectedLeafCategory && (isLoadingCategoryFilters || categoryFilterLoadError)) {
            showSubmitError({
                title: "상품을 저장할 수 없습니다.",
                cause: categoryFilterLoadError || "카테고리 필터를 아직 불러오지 못했습니다.",
                action: "필터 조회가 완료된 뒤 다시 저장해 주세요.",
            });
            return;
        }
        setIsSubmitting(true);
        setSubmitMessage("");
        setSubmitError(null);

        const filters = selectedLeafCategory
            ? categoryFilterFields.map((filter) => ({
                name: filter.filter_name,
                value: getCategoryFilterValue(filter),
                filterType: filter.filter_type,
            }))
            : [];

        const payload = {
            saveMode,
            pCode: productCode,
            productName,
            categoryId: category[2] || null,
            brandName,
            manufacturer: brandName,
            originalPrice,
            sellingPrice,
            stockQty,
            shippingAddress,
            returnAddress,
            searchKeyword,
            rocketGrowthYn: isActive ? "Y" : "N",
            normalSaleActive: isNormalSaleActive ? "Y" : "N",
            normalDiscount: normalSellingPrice,
            normalStartAt,
            normalEndAt,
            flashSaleActive: isFlashSaleActive ? "Y" : "N",
            flashDiscount: flashSellingPrice,
            flashStartAt,
            flashEndAt,
            statusCode,
            viewYn,
            options: productOptions.map((option) => (
                option.type === "DIRECT"
                && productOptions.filter((item) => item.type === "DIRECT").length === 1
                    ? { ...option, stockQty }
                    : option
            )),
            notices: productNotice,
            filters,
            existingImages: existingImages
                .filter((image) => {
                    if (image.image_type === "THUMB") return thumnailImage === image.image_url;
                    if (image.image_type === "MAIN") return mainImage === image.image_url;
                    if (image.image_type === "SUB") return subImage.includes(image.image_url);
                    if (image.image_type === "DETAIL") return detailImages.includes(image.image_url);
                    return false;
                })
                .map((image) => ({
                    imgId: image.img_id,
                    imageType: image.image_type,
                    sortOrder: image.sort_order,
                })),
        };

        // [저장] 글자 정보는 JSON 문자열로 묶고 이미지 파일은 별도 항목으로 같은 요청에 넣습니다.
        const formData = new FormData();
        formData.append("payload", JSON.stringify(payload));
        if (thumnailImage instanceof File) formData.append("thumb", thumnailImage);
        if (mainImage instanceof File) formData.append("main", mainImage);
        subImage.forEach((image) => {
            if (image instanceof File) formData.append("sub", image);
        });
        detailImages.forEach((image) => {
            if (image instanceof File) formData.append("detail", image);
        });

        try {
            const response = isEditMode
                ? await apiClient.put(`/api/adminProduct/updateData/${productId}`, formData, {
                    headers: { "Content-Type": "multipart/form-data" },
                })
                : await apiClient.post("/api/adminProduct/createData", formData, {
                    headers: { "Content-Type": "multipart/form-data" },
                });
            setSubmitMessage(response.data?.message || "상품이 저장되었습니다.");
        } catch (error) {
            const responseError = error.response?.data?.error;
            const reason = responseError || {
                title: error.response ? "상품 저장 요청이 거부되었습니다." : "서버에 연결할 수 없습니다.",
                cause: error.response?.data?.message
                    || error.message
                    || "저장 요청 중 알 수 없는 오류가 발생했습니다.",
                action: error.response
                    ? "입력값과 선택된 항목을 확인한 뒤 다시 시도해 주세요."
                    : "백엔드 서버 실행 상태와 네트워크 연결을 확인해 주세요.",
            };
            showSubmitError(reason);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoadingCategories) {
        return <div className="admin_product_regist_loading">DB 카테고리를 불러오는 중입니다.</div>;
    }
    if (categoryLoadError) {
        return (
            <div className="admin_product_regist_loading" role="alert">
                <p>{categoryLoadError}</p>
                <button type="button" onClick={() => setCategoryReloadKey((key) => key + 1)}>다시 시도</button>
            </div>
        );
    }
    if (isLoadingProduct) {
        return <div className="admin_product_regist_loading">상품 정보를 불러오는 중입니다.</div>;
    }
    if (isEditMode && productLoadError) {
        return (
            <div className="admin_product_regist_loading">
                <p>{productLoadError}</p>
                <button type="button" onClick={() => navigate("/admin/product-list")}>상품 목록으로</button>
            </div>
        );
    }

    return (
        <div className="admin_product_regist">
            {adminoption && (
                <AdminProductOption
                    existingOptions={productOptions}
                    currentProductId={productId}
                    onClose={() => setAdminoption(false)}
                    onSave={(options) => {
                        setProductOptions(options);
                        setAdminoption(false);
                    }}
                />
            )}

            <section className="admin_product_regist_title admin_page_title">
                <div className="admin_product_regist_title_left">
                    <h2 className="admin_page_heading">{isEditMode ? "상품수정" : "상품등록"}</h2>
                    <p>상품의 판매&middot;카테고리&middot;가격&middot;재고&middot;노출 상태를 조회하고 필요한 상품을 수정합니다.</p>
                </div>
                <div className="admin_product_regist_title_right">
                    <input type="button" value={isEditMode ? "상품수정" : "상품등록"} onClick={() => submitProduct("REGISTER")} className="admin_product_regist_title_btn"/>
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
                                        <input type="text" name="p_code" placeholder="상품번호를 입력하세요." value={productCode} onChange={e => setProductCode(e.target.value)}/>
                                    </div>
                                    <div className="form-group2-right">
                                        <p>브랜드 / 제조사</p>
                                        <input type="text" name="brand_name" placeholder="브랜드명을 입력하세요." value={brandName} onChange={e => setBrandName(e.target.value)}/>
                                    </div>
                                </div>
                                <div className="form-group3">
                                    <CategorySelect categories={categories} value={category} onChange={setCategory} depth={3} labels={["대분류","중분류","소분류"]} titles={["1Depth 카테고리","2Depth 카테고리","3Depth 카테고리"]} width="310px" height="52px" gap="25px"/>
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
                                    <input type="number" min="0" step="1" name="stock_qty" placeholder="수량을 입력하세요." value={stockQty} onChange={e => setStockQty(e.target.value)}/>
                                    </div>
                                    <div className="form-group2-right">
                                        <p>배송지 주소 <span className="required">*</span></p>
                                    <input type="text" name="p_address" placeholder="배송지를 입력하세요." value={shippingAddress} onChange={e => setShippingAddress(e.target.value)}/>
                                    </div>
                                </div>
                                <div className="form-group3">
                                    <p>교환&middot;반품주소 <span className="required">*</span></p>
                                <input type="text" name="return_address" placeholder="반품받을 주소를 입력하세요." value={returnAddress} onChange={e => setReturnAddress(e.target.value)}/>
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
                                            <input type="datetime-local" value={normalStartAt} onChange={e => setNormalStartAt(e.target.value)}/>
                                        </div>
                                        <div className="form-group2-right">
                                            <p>종료 일시 <span className="required">*</span></p>
                                            <input type="datetime-local" value={normalEndAt} onChange={e => setNormalEndAt(e.target.value)}/>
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
                                            <input type="datetime-local" value={flashStartAt} onChange={e => setFlashStartAt(e.target.value)}/>
                                        </div>
                                        <div className="form-group2-right">
                                            <p>종료 일시 <span className="required">*</span></p>
                                            <input type="datetime-local" value={flashEndAt} onChange={e => setFlashEndAt(e.target.value)}/>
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
                                        <input type="text" name="search_keyword" placeholder="검색키워드를 설정하세요. 구분기호 : | ( 예: 티셔츠|빨간색|언더웨어)" value={searchKeyword} onChange={e => setSearchKeyword(e.target.value)}/>
                                    </div>
                                </div>
                                <div className="form-group2">
                                {!selectedLeafCategory ? (
                                    <p className="categoryFilter_empty">3단계 카테고리를 선택하면 입력 항목이 표시됩니다.</p>
                                ) : categoryFilterLoadError ? (
                                    <p className="categoryFilter_empty">{categoryFilterLoadError}</p>
                                ) : isLoadingCategoryFilters ? (
                                    <p className="categoryFilter_empty">카테고리 필터를 불러오는 중입니다.</p>
                                ) : (
                                    <>
                                        <div className="categoryFilter_fields">
                                            {categoryFilterFields.map(filter => {
                                                const fieldKey = `${selectedLeafCategory.category_id}_${filter.filter_name}`;
                                                const value = getCategoryFilterValue(filter);
                                                const isAutomaticFilter = isRatingFilter(filter.filter_name)
                                                    || isDiscountFilter(filter.filter_name);
                                                const isBrandFilter = ["브랜드", "브랜드명"].includes(filter.filter_name);
                                                return (
                                                    <div className="categoryFilter_field" key={fieldKey}>
                                                        <label htmlFor={`categoryFilter_${fieldKey}`}>{filter.filter_name}</label>
                                                        {isAutomaticFilter ? (
                                                            <select
                                                                id={`categoryFilter_${fieldKey}`}
                                                                name={`categoryFilter_${fieldKey}`}
                                                                value={value}
                                                                disabled
                                                            >
                                                                <option value="">해당 옵션 없음</option>
                                                                {filter.options.map(option => (
                                                                    <option key={option.option_id} value={option.option_name}>{option.option_name}</option>
                                                                ))}
                                                            </select>
                                                        ) : isBrandFilter ? (
                                                            <input id={`categoryFilter_${fieldKey}`} name={`categoryFilter_${fieldKey}`} type="text" value={brandName} placeholder="기본정보에서 브랜드를 입력하세요." readOnly/>
                                                        ) : filter.filter_type === "RANGE" ? (
                                                            <input id={`categoryFilter_${fieldKey}`} name={`categoryFilter_${fieldKey}`} type="number" min="0" step="any" placeholder={`${filter.filter_name} 입력`} value={value} onChange={event => setCategoryFilterValues(current => ({ ...current, [fieldKey]: event.target.value }))}/>
                                                        ) : filter.filter_type === "RADIO" || filter.filter_type === "CHECKBOX" ? (
                                                            <select
                                                                id={`categoryFilter_${fieldKey}`}
                                                                name={`categoryFilter_${fieldKey}`}
                                                                value={value}
                                                                onChange={event => setCategoryFilterValues(current => ({ ...current, [fieldKey]: event.target.value }))}
                                                            >
                                                                <option value="">선택하세요</option>
                                                                {filter.options.map(option => (
                                                                    <option key={option.option_id} value={option.option_name}>{option.option_name}</option>
                                                                ))}
                                                            </select>
                                                        ) : (
                                                            <input id={`categoryFilter_${fieldKey}`} name={`categoryFilter_${fieldKey}`} type="text" placeholder={`${filter.filter_name} 입력`} value={value} onChange={event => setCategoryFilterValues(current => ({ ...current, [fieldKey]: event.target.value }))}/>
                                                        )}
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
                        {isLivePreviewReady && <article className="livePreview">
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
                        </article>}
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
                                    <input type="button" value={isSubmitting ? "저장 중..." : "임시저장"} className="Confirmation_item_btn_save" onClick={() => submitProduct("DRAFT")} disabled={isSubmitting}/>
                                    <input type="button" value={isSubmitting ? "저장 중..." : (isEditMode ? "상품수정" : "상품등록")} className="Confirmation_item_btn_regist" onClick={() => submitProduct("REGISTER")} disabled={isSubmitting}/>
                                </div>
                                {submitError && (
                                    <div className="submit_error" role="alert">
                                        <strong>{submitError.title}</strong>
                                        <p><b>원인:</b> {submitError.cause}</p>
                                        <p><b>조치:</b> {submitError.action}</p>
                                    </div>
                                )}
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
                                            <input type="checkbox" checked={selectedOptionIds.includes(option.id)} onChange={(event) => {
                                                    setSelectedOptionIds((current) => (
                                                        event.target.checked ? [...current, option.id] : current.filter((id) => id !== option.id)
                                                    ));
                                                }}
                                                aria-label={`${option.optionName} 선택`}/>
                                            <span className="product_option_badge">
                                                {option.type === "DIRECT" ? "직접 SKU" : "상품 연결"}
                                            </span>
                                            <strong>{option.optionName}</strong>
                                            <span>
                                                {option.type === "DIRECT" ? `재고 ${option.stockQty}개${option.isDefault ? " · 기본 옵션" : ""}` : `상품번호 ${option.linkedProductId} · 연결 상품 재고 사용`}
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
                                        <input type="radio" name="status" id="status1" checked={statusCode === "ON_SALE"} onChange={() => setStatusCode("ON_SALE")} />
                                        <label htmlFor="status1" className="status_btn">판매중</label>
                                        <input type="radio" name="status" id="status2" checked={statusCode === "SUSPENDED"} onChange={() => setStatusCode("SUSPENDED")} />
                                        <label htmlFor="status2" className="status_btn">판매중지</label>
                                        <input type="radio" name="status" id="status3" checked={statusCode === "SOLD_OUT"} onChange={() => setStatusCode("SOLD_OUT")} />
                                        <label htmlFor="status3" className="status_btn">품절</label>
                                    </div>
                                </div>
                                <div className="form-group-right">
                                    <p>노출 여부 <span className="required">*</span></p>
                                    <div className="view_div">
                                        <input type="radio" name="view" id="view1" checked={viewYn === "Y"} onChange={() => setViewYn("Y")} />
                                        <label htmlFor="view1" className="view_btn">노출</label>
                                        <input type="radio" name="view" id="view2" checked={viewYn === "N"} onChange={() => setViewYn("N")} />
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
            {submitMessage && (
                <dialog
                    className="product_submit_dialog"
                    ref={dialog => dialog?.showModal()}
                    aria-labelledby="product_submit_message"
                    onCancel={event => event.preventDefault()}
                >
                    <p id="product_submit_message">{submitMessage}</p>
                    <button type="button" onClick={() => navigate("/admin/product-list", { replace: true })}>
                        확인
                    </button>
                </dialog>
            )}
        </div>
    );
}

export default AdminProductRegist;
