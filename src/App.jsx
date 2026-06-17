import { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "무선 블루투스 이어폰",
    category: "전자기기",
    price: 59000,
    image: "https://picsum.photos/id/180/500/350",
    description: "가볍고 선명한 사운드를 제공하는 데일리 이어폰입니다.",
  },
  {
    id: 2,
    name: "프리미엄 후드티",
    category: "패션",
    price: 42000,
    image: "https://picsum.photos/id/25/500/350",
    description: "부드러운 원단과 편안한 핏을 가진 캐주얼 후드티입니다.",
  },
  {
    id: 3,
    name: "세라믹 머그컵",
    category: "생활용품",
    price: 15000,
    image: "https://picsum.photos/id/30/500/350",
    description: "따뜻한 음료를 즐기기 좋은 심플한 디자인의 머그컵입니다.",
  },
  {
    id: 4,
    name: "휴대용 미니 선풍기",
    category: "전자기기",
    price: 28000,
    image: "https://picsum.photos/id/119/500/350",
    description: "작고 가벼워 야외에서도 편리하게 사용할 수 있습니다.",
  },
  {
    id: 5,
    name: "데일리 스니커즈",
    category: "패션",
    price: 69000,
    image: "https://picsum.photos/id/65/500/350",
    description: "어떤 스타일에도 잘 어울리는 기본 스니커즈입니다.",
  },
  {
    id: 6,
    name: "우드 테이블 램프",
    category: "생활용품",
    price: 35000,
    image: "https://picsum.photos/id/1067/500/350",
    description: "은은한 조명으로 공간 분위기를 바꿔주는 테이블 램프입니다.",
  },
  {
    id: 7,
    name: "스마트 워치",
    category: "전자기기",
    price: 129000,
    image: "https://picsum.photos/id/160/500/350",
    description: "운동 기록과 알림 확인을 편리하게 도와주는 스마트 워치입니다.",
  },
  {
    id: 8,
    name: "코튼 에코백",
    category: "패션",
    price: 18000,
    image: "https://picsum.photos/id/331/500/350",
    description: "가볍고 실용적인 데일리 코튼 에코백입니다.",
  },
];

function App() {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("전체");
  const [sortType, setSortType] = useState("기본순");
  const [cartItems, setCartItems] = useState([]);

  const categories = [
    "전체",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = products
    .filter((product) =>
      product.name
        .toLowerCase()
        .includes(searchText.trim().toLowerCase())
    )
    .filter((product) =>
      selectedCategory === "전체"
        ? true
        : product.category === selectedCategory
    )
    .sort((a, b) => {
      if (sortType === "낮은 가격순") {
        return a.price - b.price;
      }

      if (sortType === "높은 가격순") {
        return b.price - a.price;
      }

      return a.id - b.id;
    });

  const handleAddToCart = (product) => {
    const existingItem = cartItems.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        )
      );
    } else {
      setCartItems([
        ...cartItems,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  };

  const totalCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalCartPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const formatPrice = (price) => {
    return price.toLocaleString("ko-KR") + "원";
  };

  return (
    <div className="app">
      <div className="shop-container">
        <header className="shop-header">
          <p className="header-label">
            React Shopping Project
          </p>

          <h1>쇼핑몰 상품 목록 페이지</h1>

          <p className="header-description">
            상품 카드 출력, 검색, 카테고리 필터,
            정렬, 장바구니 담기 기능을 구현한
            React + Vite 프로젝트입니다.
          </p>

          <div className="cart-summary">
            <span>장바구니</span>
            <strong>{totalCount}개</strong>
            <p>{formatPrice(totalCartPrice)}</p>
          </div>
        </header>

        <section className="filter-section">
          <div className="search-box">
            <label htmlFor="search">상품 검색</label>

            <input
              id="search"
              type="text"
              placeholder="상품명을 입력하세요"
              value={searchText}
              onChange={(event) =>
                setSearchText(event.target.value)
              }
            />
          </div>

          <div className="select-box">
            <label htmlFor="category">
              카테고리
            </label>

            <select
              id="category"
              value={selectedCategory}
              onChange={(event) =>
                setSelectedCategory(
                  event.target.value
                )
              }
            >
              {categories.map((category) => (
                <option
                  key={category}
                  value={category}
                >
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="select-box">
            <label htmlFor="sort">정렬</label>

            <select
              id="sort"
              value={sortType}
              onChange={(event) =>
                setSortType(event.target.value)
              }
            >
              <option value="기본순">
                기본순
              </option>
              <option value="낮은 가격순">
                낮은 가격순
              </option>
              <option value="높은 가격순">
                높은 가격순
              </option>
            </select>
          </div>
        </section>

        <section className="result-info">
          <p>
            총{" "}
            <strong>
              {filteredProducts.length}
            </strong>
            개의 상품
          </p>
        </section>

        <main className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <article
                className="product-card"
                key={product.id}
              >
                <div className="product-image-box">
                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <span className="category-badge">
                    {product.category}
                  </span>
                </div>

                <div className="product-content">
                  <h2>{product.name}</h2>

                  <p className="product-description">
                    {product.description}
                  </p>

                  <p className="product-price">
                    {formatPrice(product.price)}
                  </p>

                  <button
                    type="button"
                    className="cart-button"
                    onClick={() =>
                      handleAddToCart(product)
                    }
                  >
                    장바구니 담기
                  </button>
                </div>
              </article>
            ))
          ) : (
            <div className="empty-result">
              <h2>
                검색 결과가 없습니다.
              </h2>
              <p>
                다른 검색어나 카테고리를
                선택해 보세요.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;