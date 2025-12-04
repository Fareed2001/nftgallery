import { useEffect, useState } from "react";
const data = [
  {
    name: "AstroPunk",
    artist: "Nasir (The Glitch)",
    price: 2.5,
    image: "./artwork1.jpg",
    description:
      "The first piece in the CyberScape collection. A gritty, neon-soaked reflection of the future.",
  },
  {
    name: "The Void Walker",
    artist: "Hamza (PixelSmith)",
    price: 3.0,
    image: "./artwork2.jpg",
    description:
      "A deep dive into abstract expressionism, using primary colors and dynamic movement.",
  },
  {
    name: "Geometric Genesis",
    artist: "Shahmir (GeoMaster)",
    price: 1.5,
    image: "./artwork3.jpg",
    description:
      "Simplistic forms combining to create complexity. Low-poly done right.",
  },
  {
    name: "Monochrome Glitch",
    artist: "Hamza (PixelSmith)",
    price: 2.5,
    image: "./artwork4.jpg",
    description:
      "A beautiful accident where digital noise creates a pattern of unexpected clarity.",
  },
  {
    name: "Galactic Drifter",
    artist: "Nasir (The Glitch)",
    price: 3.0,
    image: "./artwork5.jpg",
    description:
      "A solitary ship lost between nebulae. Part of the limited Space Odyssey series.",
  },
  {
    name: "City of Arham",
    artist: "Arham (VectorKing)",
    price: 1.5,
    image: "./artwork6.jpg",
    description:
      "A tribute to the sprawling, digital metropolises of the 22nd century.",
  },
  {
    name: "Crystal Echo",
    artist: "Hatim (The Artisan)",
    price: 2.0,
    image: "./artwork7.jpg",
    description:
      "Sharp angles and vibrant reflections captured in a single, mesmerizing structure.",
  },
  {
    name: "The Last Beacon",
    artist: "Arham (VectorKing)",
    price: 2.8,
    image: "./artwork8.jpg",
    description:
      "A lonely signal fire on a distant, desolate planet. Highly detailed composition.",
  },
  {
    name: "Zenith Flow",
    artist: "Nasir (The Glitch)",
    price: 3.5,
    image: "./artwork9.jpg",
    description:
      "A masterful blend of color and light, representing the peak of digital creation.",
  },
];

export default function App() {
  const [appliedFilters, setAppliedFilters] = useState({
    sortBy: null,
    sortDirection: null,
    nameFilters: [],
    artistFilters: [],
  });
  const [hide, setHide] = useState(false);
  const [selectedNft, setSelectedNft] = useState(null);
  function handleClick(name) {
    setHide(true);
    setSelectedNft(data.find((item) => item.name === name));
    // console.log("Selected NFT:", data[index]);
  }
  return (
    <>
      <Navbar setHide={setHide} hide={hide} />
      <div className={hide ? "hide" : "container"}>
        <div>
          <Sidebar updateFilters={setAppliedFilters} />
        </div>
        <div className="gallery-section">
          <NftGallery filters={appliedFilters} handleClick={handleClick} />
        </div>
      </div>
      <div className={hide ? "detailStyle" : "hide"}>
        <DetailsCard selectedNft={selectedNft} />
      </div>
    </>
  );
}

function Navbar({ setHide, hide }) {
  return (
    <div className="navbar">
      {/* <img src="./nftlogo.png" alt="Logo" /> */}
      {!hide && <p>The Infinite Canvas</p>}
      {hide && (
        <button className="back-button" onClick={() => setHide(false)}>
          Back to Gallery
        </button>
      )}
    </div>
  );
}

function Sidebar({ updateFilters }) {
  const [isOpen, setIsOpen] = useState(true);
  const [nameFilterisOpen, setNameFilterIsOpen] = useState(true);
  const [artistFilterisOpen, setArtistFilterIsOpen] = useState(true);
  const [uniqueArtists] = useState(() => {
    const artistsSet = new Set();
    data.forEach((item) => artistsSet.add(item.artist));
    return Array.from(artistsSet).map((artist) => ({ artist }));
  });
  function handleSortBy() {
    setIsOpen(!isOpen);
  }
  function handlenameFilter() {
    setNameFilterIsOpen(!nameFilterisOpen);
  }
  function handleartistFilter() {
    setArtistFilterIsOpen(!artistFilterisOpen);
  }
  const handleChange = (sortBy, sortDirection) => {
    updateFilters((prevFilters) => ({
      ...prevFilters,
      sortBy: sortBy,
      sortDirection: sortDirection,
    }));
  };
  const handleNameChange = (name) => {
    updateFilters((prevFilters) => {
      const nameFilters = prevFilters.nameFilters.includes(name)
        ? prevFilters.nameFilters.filter((n) => n !== name)
        : [...prevFilters.nameFilters, name];
      return {
        ...prevFilters,
        nameFilters: nameFilters,
      };
    });
  };
  const handleArtistChange = (artist) => {
    updateFilters((prevFilters) => {
      const artistFilters = prevFilters.artistFilters.includes(artist)
        ? prevFilters.artistFilters.filter((a) => a !== artist)
        : [...prevFilters.artistFilters, artist];
      return {
        ...prevFilters,
        artistFilters: artistFilters,
      };
    });
  };
  return (
    <div className="sidebar">
      <div className="accordian">
        <div className="accordian-header" onClick={handleSortBy}>
          <p>Sort By</p>
          <button>{isOpen ? "-" : "+"}</button>
        </div>
        <div className={isOpen ? "sort-open" : "sort-close"}>
          <label>
            <input
              type="radio"
              name="sort"
              onClick={() => handleChange("name", "asc")}
            />
            <p>Name (A-Z)</p>
          </label>
          <label>
            <input
              type="radio"
              name="sort"
              onClick={() => handleChange("name", "desc")}
            />
            <p>Name (Z-A)</p>
          </label>
          <label>
            <input
              type="radio"
              name="sort"
              onClick={() => handleChange("price", "asc")}
            />
            <p>Price (Low to High)</p>
          </label>
          <label>
            <input
              type="radio"
              name="sort"
              onClick={() => handleChange("price", "desc")}
            />
            <p>Price (High to Low)</p>
          </label>
          <label>
            <input
              type="radio"
              name="sort"
              onClick={() => handleChange("artist", "asc")}
            />
            <p>Artist (A-Z)</p>
          </label>
          <label>
            <input
              type="radio"
              name="sort"
              onClick={() => handleChange("artist", "desc")}
            />
            <p>Artist (Z-A)</p>
          </label>
        </div>
      </div>
      <div className="accordian">
        <div className="accordian-header" onClick={handlenameFilter}>
          <p>Name</p>
          <button>{nameFilterisOpen ? "-" : "+"}</button>
        </div>
        <div
          className={
            nameFilterisOpen ? "name-filter-open" : "name-filter-close"
          }
        >
          <div className="searchbar">
            <input type="text" placeholder="Search by name..." />
          </div>
          <label>
            {data.map((item, index) => (
              <div className="checkbox-item" key={index}>
                <input
                  type="checkbox"
                  name="names"
                  onChange={() => handleNameChange(item.name)}
                />
                <p>{item.name}</p>
              </div>
            ))}
          </label>
        </div>
      </div>
      <div className="accordian">
        <div className="accordian-header" onClick={handleartistFilter}>
          <p>Artist</p>
          <button>{artistFilterisOpen ? "-" : "+"}</button>
        </div>
        <div
          className={
            artistFilterisOpen ? "name-filter-open" : "name-filter-close"
          }
        >
          <div className="searchbar">
            <input type="text" placeholder="Search by name..." />
          </div>
          <label>
            {uniqueArtists.map((item, index) => (
              <div className="checkbox-item" key={index}>
                <input
                  type="checkbox"
                  name="names"
                  onChange={() => handleArtistChange(item.artist)}
                />
                <p>{item.artist}</p>
              </div>
            ))}
          </label>
        </div>
      </div>
    </div>
  );
}

function NftGallery({ filters, handleClick }) {
  const [filteredData, setFilteredData] = useState(data);
  useEffect(() => {
    let updatedData = [...data];
    if (filters.nameFilters.length > 0) {
      updatedData = updatedData.filter((item) =>
        filters.nameFilters.includes(item.name)
      );
    }
    if (filters.artistFilters.length > 0) {
      updatedData = updatedData.filter((item) =>
        filters.artistFilters.includes(item.artist)
      );
    }
    if (filters.sortBy) {
      updatedData.sort((a, b) => {
        if (filters.sortDirection === "asc") {
          return a[filters.sortBy] > b[filters.sortBy] ? 1 : -1;
        } else {
          return a[filters.sortBy] < b[filters.sortBy] ? 1 : -1;
        }
      });
    }
    setFilteredData(updatedData);
  }, [filters]);

  return (
    <div className="nft-gallery">
      {filteredData.map((item, index) => (
        <div
          className="nft-card"
          key={index}
          onClick={() => handleClick(item.name)}
        >
          <img src={item.image} alt={item.name} />
          <div className="nft-info">
            <p className="nft-name">{item.name}</p>
            <p className="nft-artist">Artist: {item.artist}</p>
            <p className="nft-price">Price: ${item.price}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function DetailsCard({ selectedNft }) {
  return (
    <div className="details-card">
      {selectedNft ? (
        <>
          <img src={selectedNft.image} alt={selectedNft.name} />
          <div className="details-info">
            <h2>{selectedNft.name}</h2>
            <p>Artist: {selectedNft.artist}</p>
            <p>Price: ${selectedNft.price}</p>
            <p>Description: {selectedNft.description}</p>
          </div>
        </>
      ) : (
        <p>No NFT selected</p>
      )}
    </div>
  );
}
