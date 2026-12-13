import { useState, useEffect } from "react";
import "../styles/EducationalResources.css";

import {
  FaRecycle,
  FaLeaf,
  FaBatteryHalf,
  FaBan,
  FaSearch,
} from "react-icons/fa";

import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

function EducationalResources() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [selectedCard, setSelectedCard] = useState(null);

  const [resources, setResources] = useState([]);
  const [searchResult, setSearchResult] = useState(null);

  const [loading, setLoading] = useState(true);
  const [repairTips, setRepairTips] = useState([]);

  // Fetch resource cards from backend
  useEffect(() => {
    const fetchResources = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/resources`
        );

        const data = await response.json();

        setResources(data.data);
      } catch (error) {
        console.error("Error fetching resources:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  // Search waste item from backend
  useEffect(() => {
    if (!search.trim()) {
      setSearchResult(null);
      return;
    }

    const searchWaste = async () => {
      try {
const response = await fetch(
  `${API_BASE_URL}/resources/search?item=${encodeURIComponent(search)}`
);

        const data = await response.json();

        if (response.ok) {
          setSearchResult(data.data);
        } else {
          setSearchResult(null);
        }
      } catch (error) {
        console.error("Waste search error:", error);
        setSearchResult(null);
      }
    };

    const delay = setTimeout(() => {
      searchWaste();
    }, 500);

    return () => clearTimeout(delay);
  }, [search]);
  // Fetch repair tips from backend
  useEffect(() => {
    const fetchRepairTips = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/repair-tips`
        );

        const data = await response.json();

        setRepairTips(data.data);
      } catch (error) {
        console.error("Error fetching repair tips:", error);
      }
    };

    fetchRepairTips();
  }, []);
  // Get icon according to backend value
  const getIcon = (icon) => {
    if (icon === "recycle") {
      return <FaRecycle className="resource-icon" />;
    }

    if (icon === "leaf") {
      return <FaLeaf className="resource-icon" />;
    }

    if (icon === "battery") {
      return <FaBatteryHalf className="resource-icon" />;
    }

    if (icon === "ban") {
      return <FaBan className="resource-icon" />;
    }

    return null;
  };



  return (
    <div className="resources-page">

      {/* Header */}
      <div className="resource-title">

        <FaArrowLeft
          className="back-icon"
          onClick={() => navigate("/dashboard")}
        />

        <h1>Educational Resources</h1>

      </div>

      <p className="resource-text">
        Learn how to manage your waste correctly and keep the city clean.
      </p>


      {/* Search Section */}
      <div className="search-box">

        <h2>
          <FaSearch /> What goes where?
        </h2>

        <input
          type="text"
          placeholder="Type pizza box, battery..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (

          <div className="search-result">

            {searchResult ? (
              <>
                {searchResult ? (
  <>
    <strong>{searchResult.title}</strong>
    <br />

    {searchResult.wasteItem} ➜ {searchResult.binType}

    <br />

    <small>{searchResult.content}</small>
  </>
) : (
  "No result found"
)}
              </>
            ) : (
              "No result found"
            )}

          </div>

        )}

      </div>


      {/* Resource Cards */}
      {loading ? (

        <p>Loading resources...</p>

      ) : (

        <div className="resource-grid">

{resources
  .filter((resource) => resource.type === "category")
  .map((resource) => (
            <div
              className="resource-card"
              key={resource._id}
              onClick={() =>
                setSelectedCard(resource)
              }
            >

              {getIcon(resource.icon)}

              <h3>
                {resource.title}
              </h3>

              <p>
                {resource.description}
              </p>

            </div>

          ))}

        </div>

            )}

      {/* Quiz Section */}
      <div className="quiz-section">
        <h2>Test Your Knowledge</h2>

        <p>
          Take a quick quiz and learn more about waste management.
        </p>

        <button
          className="quiz-btn"
          onClick={() => navigate("/dashboard/quiz")}
        >
          Start Waste Quiz
        </button>
      </div>

      {/* Repair Before Replace */}
      <div className="repair-section">
  <h2>Repair Before Replace</h2>

  <p>
    Before throwing something away, check if it can be repaired or reused.
  </p>

  <div className="repair-grid">
    {repairTips.map((tip) => (
      <div className="repair-card" key={tip._id}>
        <h3>{tip.item}</h3>

        <p>
          <strong>Problem:</strong> {tip.problem}
        </p>

        <p>
          <strong>What you can do:</strong> {tip.solution}
        </p>

        <p>
          <strong>Why it matters:</strong> {tip.benefit}
        </p>
      </div>
    ))}
  </div>
</div>

      
      


      {/* Modal */}
      {selectedCard && (

        <div className="modal-overlay">

          <div className="modal-box">

            <h2>
              {selectedCard.title}
            </h2>

            <p>
              {selectedCard.content}
            </p>

            <button
              onClick={() =>
                setSelectedCard(null)
              }
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default EducationalResources;