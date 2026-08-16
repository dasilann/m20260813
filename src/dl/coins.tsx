//async function fetchCoinData0() {
  // const response = await fetch(
  // //  'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd'
  // );

  async function fetchCoinData() {
  const response = await fetch(
    'https://www.thecocktaildb.com/api/json/v1/1/list.php?c=list'
  );
  if (!response.ok) {
    throw new Error(`Coin API request failed: ${response.status}`);
  }
  return response.json();
}

export default fetchCoinData;
