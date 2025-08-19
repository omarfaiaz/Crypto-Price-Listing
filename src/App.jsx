import { useState, useEffect } from "react";
import HomePage from "./pages/home";
import AboutPage from "./pages/about";
import CoinDetailsPage from "./pages/coinDetais";
import NotFoundPage from "./pages/not-found";
import { Routes, Route } from "react-router";
import Header from "./components/Header";

const API_URL = import.meta.env.VITE_API_URL;
const App = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [limit, setLimit] = useState(10);
  const [filter, setFilter] = useState("");
  const [sortby, setSortBy] = useState("");

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const res = await fetch(
          `${API_URL}?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`
        );
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await res.json();
        console.log(data);
        setCoins(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCoins();
    // fetch(API_URL)
    //   .then((response) => {
    //     if (!response.ok) {
    //       throw new Error("Network response was not ok");
    //     }
    //     return response.json();
    //   })
    //   .then((data) => {
    //     console.log(data);
    //     setCoins(data);
    //     setLoading(false);
    //   })
    //   .catch((error) => {
    //     console.error("Error fetching data:", error);
    //     setError(error.message);
    //     setLoading(false);
    //   });
  }, [limit]);

  const handleFilter = (e) => {
    setLoading(true);
    const value = e.target.value;
    setLimit(value);
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setFilter(value);
  };

  const handleSort = (e) => {
    const value = e.target.value;
    setSortBy(value);
  };

  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              coins={coins}
              filter={filter}
              setFilter={setFilter}
              limit={limit}
              setLimit={setLimit}
              sortby={sortby}
              setSortby={setSortBy}
              loading={loading}
              error={error}
              handleFilter={handleFilter}
              handleChange={handleChange}
              handleSort={handleSort}
            />
          }
        />
        <Route path="/about" element={<AboutPage />}></Route>
        <Route path="/coin/:id" element={<CoinDetailsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
};

export default App;
