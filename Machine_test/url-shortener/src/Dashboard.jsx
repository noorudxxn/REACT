import { useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "./Navbar";

import {
    getUrls,
    saveUrls,
    getCurrentUser,
    generateCode
} from "./storage";

function Dashboard() {

    const user = getCurrentUser();

    const [urls, setUrls] = useState(
        getUrls().filter(
            u => u.username === user.username
        )
    );

    const [title, setTitle] = useState("");

    const [originalUrl, setOriginalUrl] = useState("");

    const [search, setSearch] = useState("");

    const [error, setError] = useState("");

    const [editId, setEditId] = useState(null);

    const [page, setPage] = useState(1);

    const pageSize = 3;

    // Dashboard Statistics

    const totalUrls = urls.length;

    const totalClicks = urls.reduce(
        (total, url) => total + (url.clickCount || 0),
        0
    );

    const remainingSlots = 5 - totalUrls;

    const activeUrls = urls.length;

        // Save URLs in localStorage

        function updateStorage(updatedUrls) {

            setUrls(updatedUrls);

            const allUrls = getUrls();

            const otherUsersUrls = allUrls.filter(
                u => u.username !== user.username
            );

            saveUrls([...otherUsersUrls, ...updatedUrls]);

        }


    // Create or update URL

    function handleSubmit(e) {

        e.preventDefault();

        let parsedUrl;

        try {

            parsedUrl = new URL(originalUrl);

            if (!["http:", "https:"].includes(parsedUrl.protocol)) {
                throw new Error();
            }

        } catch {

            setError("Enter a valid URL");

            return;

        }


        // Edit existing URL

        if (editId) {

            const updatedUrls = urls.map(u => {

                if (u.id === editId) {

                    return {
                        ...u,
                        title: title,
                        original_url: parsedUrl.href
                    };

                }

                return u;

            });

            updateStorage(updatedUrls);

            setEditId(null);

        }


        // Create new URL

        else {

            if (urls.length >= 5) {

                setError("Maximum 5 URLs allowed");

                return;

            }

            const allUrls = getUrls();

            let code = generateCode();

            while (allUrls.some(u => u.short_url === code)) {

                code = generateCode();

            }

            const newUrl = {

                id: Date.now(),

                username: user.username,

                title: title,

                original_url: parsedUrl.href,

                short_url: code,

                clickCount: 0,

                added_time: new Date().toLocaleString(),

                isDisabled: false

            };

            const updatedUrls = [ newUrl, ...urls];

            updateStorage(updatedUrls);

        }

        setTitle("");

        setOriginalUrl("");

        setError("");

    }


    // Edit URL

    function handleEdit(item) {

        setEditId(item.id);

        setTitle(item.title);

        setOriginalUrl(item.original_url);

    }

    // disable button

    function handleToggleDisable(id) {
    const updatedUrls = urls.map(url => {
        if (url.id === id) {
            return {
                ...url,
                isDisabled: !url.isDisabled
            };
        }

        return url;
    });

    updateStorage(updatedUrls);
}

    // Delete URL

    function handleDelete(id) {

        if (!window.confirm("Are you sure you want to delete this URL?")) {

            return;

        }

        const updatedUrls = urls.filter(
            u => u.id !== id
        );

        updateStorage(updatedUrls);

    }


    // Copy Short URL

    function handleCopy(code) {

        const shortLink = `${window.location.origin}/${code}`;

        navigator.clipboard.writeText(shortLink);

        alert("Short URL copied successfully!");

    }


    // Search URLs

    const filteredUrls = urls.filter(

        u =>

            u.title.toLowerCase().includes(search.toLowerCase()) ||

            u.original_url.toLowerCase().includes(search.toLowerCase())

    );


    // Pagination

    const totalPages = Math.max(

        1,

        Math.ceil(filteredUrls.length / pageSize)

    );

    const startIndex = (page - 1) * pageSize;

    const displayedUrls = filteredUrls.slice(

        startIndex,

        startIndex + pageSize

    );


    return (

        <>

            <Navbar />

            <div className="home-container">

                {/* Dashboard Statistics */}

                <div className="stats-container">

                    <div className="stats-card">

                        <h3>Total URLs</h3>

                        <h1>{totalUrls}</h1>

                    </div>


                    <div className="stats-card">

                        <h3>Total Clicks</h3>

                        <h1>{totalClicks}</h1>

                    </div>


                    <div className="stats-card">

                        <h3>Remaining Slots</h3>

                        <h1>{remainingSlots}</h1>

                    </div>


                    <div className="stats-card">

                        <h3>Active URLs</h3>

                        <h1>{activeUrls}</h1>

                    </div>

                </div>

                <div className="home-header">

                    <div>

                        <h1>My URLs</h1>

                        <p>Manage all your shortened links</p>

                    </div>

                </div>


                {/* Create URL Form */}

                <form className="url-form" onSubmit={handleSubmit}>

                    <h2>

                        {editId ? "Edit URL" : "Create Short URL"}

                    </h2>

                    {error && <p className="error">{error}</p>}


                    <label>Title</label>

                    <input

                        type="text"

                        placeholder="Enter URL title"

                        value={title}

                        onChange={(e) => setTitle(e.target.value)}

                        required

                    />


                    <label>Original URL</label>

                    <input

                        type="url"

                        placeholder="https://example.com"

                        value={originalUrl}

                        onChange={(e) => setOriginalUrl(e.target.value)}

                        required

                    />


                    <button type="submit">

                        {editId ? "Update URL" : "Create Short URL"}

                    </button>


                    {editId && (

                        <button

                            type="button"

                            onClick={() => {

                                setEditId(null);

                                setTitle("");

                                setOriginalUrl("");

                                setError("");

                            }}

                        >

                            Cancel Edit

                        </button>

                    )}

                </form>


                {/* Search */}

                <input

                    className="search"

                    type="text"

                    placeholder="Search URLs..."

                    value={search}

                    onChange={(e) => {

                        setSearch(e.target.value);

                        setPage(1);

                    }}

                />


                {/* Display URLs */}

                <div className="url-list">

                    {displayedUrls.length === 0 ? (

                        <h3>No URLs found</h3>

                    ) : (

                        displayedUrls.map(item => (

                            <div className="url-card" key={item.id}>

                                <div className="url-info">

                                    <h3>{item.title}</h3>

                                    <p className="original-url">

                                        {item.original_url}

                                    </p>


                                    <Link

                                        to={`/${item.short_url}`}

                                        target="_blank"

                                    >

                                        {window.location.origin}/{item.short_url}

                                    </Link>


                                    <p className="date">

                                        Created: {item.added_time}

                                    </p>

                                </div>


                                <div className="url-actions">
                                    
                                    <button className={`btn ${item.isDisabled ? "btn-success" : "btn-warning"}`}
                                    onClick={() => handleToggleDisable(item.id)}
                                    
                                    >
                                        {item.isDisabled ? "Enable" : "Disable"}
                                    </button>

                                    <button

                                        onClick={() => handleCopy(item.short_url)}

                                    >

                                        Copy

                                    </button>


                                    <button

                                        onClick={() => handleEdit(item)}

                                    >

                                        Edit

                                    </button>


                                    <button

                                        onClick={() => handleDelete(item.id)}

                                    >

                                        Delete

                                    </button>

                                </div>

                            </div>

                        ))

                    )}

                </div>


                {/* Pagination */}

                <div className="pagination">

                    <button

                        disabled={page === 1}

                        onClick={() => setPage(page - 1)}

                    >

                        Previous

                    </button>


                    <span>

                        Page {page} of {totalPages}

                    </span>


                    <button

                        disabled={page === totalPages}

                        onClick={() => setPage(page + 1)}

                    >

                        Next

                    </button>

                </div>

            </div>

        </>

    );

}

export default Dashboard;