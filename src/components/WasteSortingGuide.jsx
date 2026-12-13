import React from "react";
import "./WasteSortingGuide.css";
  import {
  FaRecycle,
  FaFileAlt,
  FaWineBottle,
  FaAppleAlt,
  FaLeaf,
  FaBatteryHalf,
  FaPlug,
  FaExclamationTriangle,
} from "react-icons/fa";
function WasteSortingGuide({
  selectedWaste,
  setSelectedWaste,
}) {
  return (
    <div className="waste-guide">
      <h3 className="guide-heading">Waste Sorting Guide</h3>

      <div className="waste-grid">
        {/* Recyclables */}
<div
  className={`waste-card recyclable ${
    selectedWaste === "Recyclables"
      ? "active-card"
      : ""
  }`}
  onClick={() =>
    setSelectedWaste("Recyclables")
  }
>
            <h4>Recyclables</h4>

          <div className="icons">
        <FaRecycle />
            <FaFileAlt />
            <FaWineBottle />
          </div>

          <div className="tooltip">
            Plastics, Paper, Cardboard, Glass
          </div>
        </div>

        {/* Organics */}
<div
  className={`waste-card organic ${
    selectedWaste === "Organics"
      ? "active-card"
      : ""
  }`}
  onClick={() =>
    setSelectedWaste("Organics")
  }
>          <h4>Organics</h4>

          <div className="icons">
            <FaAppleAlt />
            <FaLeaf />
            <FaAppleAlt />
          </div>

          <div className="tooltip">
            Food Waste, Fruit Peels, Leaves
          </div>
        </div>

        {/* Hazardous */}
<div
  className={`waste-card hazardous ${
    selectedWaste === "Hazardous"
      ? "active-card"
      : ""
  }`}
  onClick={() =>
    setSelectedWaste("Hazardous")
  }
>          <h4>Hazardous</h4>

          <div className="icons">
            <FaBatteryHalf />
            <FaPlug />
            <FaExclamationTriangle />
          </div>

          <div className="tooltip">
            Batteries, Wires, Chemicals
          </div>
        </div>
      </div>
    </div>
  );
}

export default WasteSortingGuide;