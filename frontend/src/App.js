import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");

  const handleShorten = async () => {

    try {

      setError("");

      const response = await axios.post("http://localhost:5000/api/url/shorten", {
        longUrl: longUrl
      }
      );

      setShortUrl(response.data.shortUrl);

    } catch (err) {

      setShortUrl("");

      setError(
        err.response?.data?.message ||
        "Something went wrong"
      );

    }

  };

  const copyLink = () => {

    navigator.clipboard.writeText(
      shortUrl
    );

    alert("Copied");

  };

  return (

    <div className="container">

      <h1>
        URL Shortener
      </h1>

      <input
        type="text"
        placeholder="Enter URL"
        value={longUrl}
        onChange={(e) =>
          setLongUrl(e.target.value)
        }
      />

      <button
        onClick={handleShorten}
      >
        Shorten
      </button>

      {

        error &&

        <p className="error">

          {error}

        </p>

      }

      {

        shortUrl &&

        <div className="result">

          <h3>

            Short URL

          </h3>

          <a
            href={shortUrl}
            target="_blank"
            rel="noreferrer"
          >

            {shortUrl}

          </a>

          <br />

          <button
            onClick={copyLink}
          >

            Copy

          </button>

        </div>

      }

    </div>

  );

}

export default App;