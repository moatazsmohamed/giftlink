import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { urlConfig } from '../../config';

function SearchPage() {

    // Task 1: state variables for the search query, filters and search results
    const [searchQuery, setSearchQuery] = useState('');
    const [category, setCategory] = useState('');
    const [condition, setCondition] = useState('');
    const [ageRange, setAgeRange] = useState(10);
    const [searchResults, setSearchResults] = useState([]);

    const categories = ['Living', 'Bedroom', 'Bathroom', 'Kitchen', 'Office'];
    const conditions = ['New', 'Like New', 'Older'];

    useEffect(() => {
        // fetch all products
        const fetchProducts = async () => {
            try {
                let url = `${urlConfig.backendUrl}/api/gifts`;
                console.log(url);
                const response = await fetch(url);
                if (!response.ok) {
                    //something went wrong
                    throw new Error(`HTTP error; ${response.status}`);
                }
                const data = await response.json();
                setSearchResults(data);
            } catch (error) {
                console.log('Fetch error: ' + error.message);
            }
        };

        fetchProducts();
    }, []);

    // Task 2: Fetch search results from the API based on user inputs.
    const fetchSearchResults = async () => {
        try {
            const params = new URLSearchParams();
            if (searchQuery) params.append('name', searchQuery);
            if (category) params.append('category', category);
            if (condition) params.append('condition', condition);
            if (ageRange) params.append('age_years', ageRange);

            const response = await fetch(`${urlConfig.backendUrl}/api/search?${params.toString()}`);
            if (!response.ok) {
                throw new Error(`HTTP error; ${response.status}`);
            }
            const data = await response.json();
            setSearchResults(data);
        } catch (error) {
            console.log('Search error: ' + error.message);
        }
    };

    const navigate = useNavigate();

    // Task 6: Navigate to the details page of a selected gift.
    const goToDetailsPage = (productId) => {
        navigate(`/details/${productId}`);
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="filter-section mb-3 p-3 border rounded">
                        <h5>Filters</h5>
                        <div className="d-flex flex-column">
                            {/* Task 3: Dynamically generate category and condition dropdown options */}
                            <label htmlFor="categorySelect">Category</label>
                            <select
                                id="categorySelect"
                                className="form-select mb-2"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            >
                                <option value="">All Categories</option>
                                {categories.map((c) => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>

                            <label htmlFor="conditionSelect">Condition</label>
                            <select
                                id="conditionSelect"
                                className="form-select mb-2"
                                value={condition}
                                onChange={(e) => setCondition(e.target.value)}
                            >
                                <option value="">All Conditions</option>
                                {conditions.map((c) => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>

                            {/* Task 4: age range slider and selected value */}
                            <label htmlFor="ageRange">Max age (years): {ageRange}</label>
                            <input
                                id="ageRange"
                                type="range"
                                className="form-range"
                                min="0"
                                max="10"
                                step="0.5"
                                value={ageRange}
                                onChange={(e) => setAgeRange(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Task 7: text input for search criteria */}
                    <input
                        type="text"
                        className="form-control mb-2"
                        placeholder="Search gifts by name"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />

                    {/* Task 8: search button */}
                    <button className="btn btn-primary mb-3" onClick={fetchSearchResults}>
                        Search
                    </button>

                    {/* Task 5: Display search results and handle empty results */}
                    {searchResults.length === 0 ? (
                        <p>No results found.</p>
                    ) : (
                        <ul className="list-group">
                            {searchResults.map((gift) => (
                                <li key={gift.id} className="list-group-item d-flex justify-content-between align-items-center">
                                    {gift.name}
                                    <button
                                        className="btn btn-sm btn-outline-primary"
                                        onClick={() => goToDetailsPage(gift.id)}
                                    >
                                        View Details
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
}

export default SearchPage;
