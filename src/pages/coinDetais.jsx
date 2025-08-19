import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import Spinner from "../components/Spinner";
import CoinChart from "../components/CoinChart";

const COIN_API_URL = import.meta.env.VITE_COIN_API_URL;
const CoinDetailsPage = () => {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const res = await fetch(`${COIN_API_URL}/${id}`);
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await res.json();
        
        setCoin(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCoins();
  }, [id]);
  return (
    <div className="coin-details-container">
      <Link to="/" className="back-link">
        🔙Back to Home
      </Link>
      <h1 className="coin-details-title">
        {coin ? `${coin.name} ${coin.symbol.toUpperCase()}` : "Coin Details"}
      </h1>

      {loading && <Spinner color="blue" />}
      {!loading && error && <div className="error">Error: {error}</div>}

      {!loading && !error && coin && (
        <div className="coin-details">
          <img src={coin.image.large} alt={coin.name} className="coin-image" />
          <p>
            <strong>Current Price:</strong> $
            {coin.market_data.current_price.usd.toLocaleString()}
          </p>
          <p>
            <strong>Market Cap:</strong> $
            {coin.market_data.market_cap.usd.toLocaleString()}
          </p>
          <div className="coin-details-info">
            <h4>Rank #{coin.market_cap_rank}</h4>
            <h4>
              All-Time High: ${coin.market_data.ath.usd.toLocaleString()} on
              {new Date(coin.market_data.ath_date.usd).toLocaleString()}
            </h4>
            <h4>
              All-Time Low: ${coin.market_data.atl.usd.toLocaleString()} on
              {new Date(coin.market_data.atl_date.usd).toLocaleString()}
            </h4>

            <CoinChart coinID={coin.id} />
          </div>
          <p>
            <strong>24H Change:</strong>{" "}
            <span
              className={
                coin.market_data.price_change_percentage_24h > 0
                  ? "positive"
                  : "negative"
              }
            >
              {coin.market_data.price_change_percentage_24h}%
            </span>
          </p>
          <p>{coin.description.en.split(".")[0]}</p>

          <div className="coin-details-lin">
            {coin.links.homepage.length > 0 && (
              <a
                href={coin.links.homepage[0]}
                target="_blank"
                rel="noopener noreferrer"
              >
                Official Website
              </a>
            )}

            {coin.categories.length > 0 && (
              <p className="categories">
                Categories: {coin.categories.join(", ")}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CoinDetailsPage;
