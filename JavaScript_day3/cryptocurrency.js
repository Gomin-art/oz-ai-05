const cryptoList = document.getElementById('cryptoList');
const searchInput = document.getElementById('searchInput');
const loading = document.getElementById('loading');
const cryptoTable = document.getElementById('cryptoTable');
const allTab = document.getElementById('allTab');
const favoritesTab = document.getElementById('favoritesTab');
const updateStatus = document.getElementById('updateStatus');

let allCryptoData = [];
let favorites = loadFavorites();
let currentTab = 'all'; // 'all' 또는 'favorites'
let isFetching = false;

// LocalStorage에 저장된 관심항목을 불러오는 함수
function loadFavorites() {
    try {
        const savedFavorites = JSON.parse(localStorage.getItem('favorites'));
        return Array.isArray(savedFavorites) ? savedFavorites : [];
    } catch (error) {
        console.error('관심항목 불러오기 오류:', error);
        return [];
    }
}

// API에서 데이터를 불러오는 함수
async function fetchCryptoData() {
    // 이전 요청이 끝나지 않았다면 중복 요청하지 않음
    if (isFetching) return;
    isFetching = true;

    try {
        const response = await fetch(
            'https://api4.binance.com/api/v3/ticker/24hr',
            { cache: 'no-store' }
        );

        if (!response.ok) {
            throw new Error('데이터를 불러오는데 실패했습니다.');
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error('올바르지 않은 API 응답입니다.');
        }

        // USDT 마켓 데이터만 필터링하고 현재가가 0인 항목 제외
        // 거래대금이 큰 순서대로 정렬
        allCryptoData = data
            .filter(item => item.symbol.endsWith('USDT') && parseFloat(item.lastPrice) !== 0)
            .sort((a, b) => parseFloat(b.quoteVolume) - parseFloat(a.quoteVolume));

        filterAndRender();
        loading.classList.add('hidden');
        cryptoTable.classList.remove('hidden');
        updateStatus.textContent = `1초마다 자동 갱신 · 마지막 업데이트 ${new Date().toLocaleTimeString('ko-KR')}`;
    } catch (error) {
        console.error('Error:', error);
        loading.textContent = '데이터를 불러오는 중 오류가 발생했습니다.';
        updateStatus.textContent = 'API 연결 오류 · 잠시 후 다시 시도합니다.';
    } finally {
        isFetching = false;
    }
}

// 탭 및 검색어에 따라 데이터를 필터링하고 렌더링하는 함수
function filterAndRender() {
    const searchTerm = searchInput.value.toUpperCase();
    let filteredData = allCryptoData.filter(item => item.symbol.includes(searchTerm));

    if (currentTab === 'favorites') {
        filteredData = filteredData.filter(item => favorites.includes(item.symbol));
    }

    renderData(filteredData);
}

// 데이터를 화면에 렌더링하는 함수
function renderData(data) {
    cryptoList.innerHTML = '';

    if (data.length === 0) {
        const emptyRow = document.createElement('tr');
        emptyRow.className = 'empty-row';
        emptyRow.innerHTML = `
            <td colspan="6">
                ${currentTab === 'favorites'
                    ? '관심항목이 없습니다. 별 버튼을 눌러 추가해보세요.'
                    : '검색 결과가 없습니다.'}
            </td>
        `;
        cryptoList.appendChild(emptyRow);
        return;
    }

    data.forEach(item => {
        const row = document.createElement('tr');
        
        const priceChange = parseFloat(item.priceChangePercent);
        const changeClass = priceChange >= 0 ? 'up' : 'down';
        const sign = priceChange >= 0 ? '+' : '';
        const isFavorite = favorites.includes(item.symbol);

        row.innerHTML = `
            <td>
                <button class="fav-btn ${isFavorite ? 'active' : ''}" onclick="toggleFavorite('${item.symbol}')">
                    ${isFavorite ? '★' : '☆'}
                </button>
            </td>
            <td class="symbol">${item.symbol}</td>
            <td>${parseFloat(item.lastPrice).toLocaleString()}</td>
            <td class="${changeClass}">${sign}${priceChange.toFixed(2)}%</td>
            <td>${parseFloat(item.highPrice).toLocaleString()}</td>
            <td>${parseFloat(item.lowPrice).toLocaleString()}</td>
        `;
        
        cryptoList.appendChild(row);
    });
}

// 관심항목 토글 함수
window.toggleFavorite = function(symbol) {
    const index = favorites.indexOf(symbol);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(symbol);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    filterAndRender();
};

// 검색 기능 구현
searchInput.addEventListener('input', () => {
    filterAndRender();
});

// 탭 전환 기능 구현
allTab.addEventListener('click', () => {
    currentTab = 'all';
    allTab.classList.add('active');
    favoritesTab.classList.remove('active');
    filterAndRender();
});

favoritesTab.addEventListener('click', () => {
    currentTab = 'favorites';
    favoritesTab.classList.add('active');
    allTab.classList.remove('active');
    filterAndRender();
});

// 초기 데이터 로드
fetchCryptoData();

// 1초마다 데이터 갱신
setInterval(fetchCryptoData, 1000);