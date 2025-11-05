// async function init(){
//     const res = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false")
//     const data = await res.json()

//     renderData(data)
// }

// function renderData(data){
//     const table = document.querySelector("table")
//     data.forEach(element => {
//         const row = document.createElement('tr')
//         const rowData1 = document.createElement('td')
//         rowData1.innerHTML = data?.name
//         const rowData2 = document.createElement('td')
//         rowData1.innerHTML = data?.symbol
//         const rowData3 = document.createElement('td')
//         rowData1.innerHTML = data?.name
//         const rowData4 = document.createElement('td')
//         rowData1.innerHTML = data?.name
//         const rowData5 = document.createElement('td')
//         rowData1.innerHTML = data?.name
//         const rowData6 = document.createElement('td')
//         rowData1.innerHTML = data?.name
//         const rowData7 = document.createElement('td')
//         rowData1.innerHTML = data?.name
//     });
// }

// init()

const API_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

let cryptoData = [];

// --- FETCH USING .then() ---
function fetchDataThen() {
  fetch(API_URL)
    .then((res) => res.json())
    .then((data) => {
      cryptoData = data;
      renderTable(cryptoData);
    })
    .catch((err) => console.error("Error fetching data with .then:", err));
}

// --- FETCH USING async/await ---
async function fetchDataAsync() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    cryptoData = data;
    renderTable(cryptoData);
  } catch (error) {
    console.error("Error fetching data with async/await:", error);
  }
}

// --- RENDER TABLE ---
function renderTable(data) {
  const tableBody = document.getElementById("tableBody");
  tableBody.innerHTML = "";

  data.forEach((coin) => {
    const row = `
      <tr>
        <td><img src="${coin.image}" alt="${coin.name}" /></td>
        <td>${coin.name}</td>
        <td>${coin.symbol.toUpperCase()}</td>
        <td>$${coin.current_price.toLocaleString()}</td>
        <td>$${coin.market_cap.toLocaleString()}</td>
        <td>$${coin.total_volume.toLocaleString()}</td>
        <td style="color:${coin.price_change_percentage_24h > 0 ? 'lime' : 'red'}">
          ${coin.price_change_percentage_24h.toFixed(2)}%
        </td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

// --- SEARCH FUNCTIONALITY ---
document.getElementById("searchBtn").addEventListener("click", () => {
  const searchValue = document
    .getElementById("searchInput")
    .value.toLowerCase();
  const filtered = cryptoData.filter(
    (coin) =>
      coin.name.toLowerCase().includes(searchValue) ||
      coin.symbol.toLowerCase().includes(searchValue)
  );
  renderTable(filtered);
});

// --- SORT FUNCTIONALITY ---
document.getElementById("sortMarketCapBtn").addEventListener("click", () => {
  const sorted = [...cryptoData].sort((a, b) => b.market_cap - a.market_cap);
  renderTable(sorted);
});

document.getElementById("sortChangeBtn").addEventListener("click", () => {
  const sorted = [...cryptoData].sort(
    (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h
  );
  renderTable(sorted);
});

// --- INITIAL FETCH (choose one method to display first) ---
fetchDataAsync(); // or fetchDataThen();
