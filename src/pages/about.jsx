const AboutPage = () => {
  return (
    <div className="about">
      <h1>About Crypto Dash</h1>
      <p>
        Crypto Dash is a simple React application that displays live
        cryptocurrency data using the CoinGecko API.
      </p>
      <p>
        You can explore the top cryptocurrencies by market cap, filter by name
        or symbol, and sort them by price, market cap, or 24-hour change.
      </p>
      <p>
        I worked on this project as hands-on React practice to focus on
        consuming external REST APIs, managing state for search and sorting, and
        handling client-side routing.
      </p>
      <p>
        🚀 Future features might include detailed coin views, favorites,
        pagination, and much more!
      </p>
    </div>
  );
};

export default AboutPage;
