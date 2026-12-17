import { useEffect, useRef } from "react";

import { useParams, Link } from "react-router-dom";

import { getUrls, saveUrls } from "./storage";

function RedirectPage() {

    const { shortCode } = useParams();

    const redirected = useRef(false);

    const urls = getUrls();

    const selectedUrl = urls.find(
        u => u.short_url === shortCode
    );

    useEffect(() => {
        if (selectedUrl && selectedUrl.isDisabled) {
            return;
        }

        if (selectedUrl && !redirected.current) {

            redirected.current = true;

            const allUrls = getUrls();

            const updatedUrls = allUrls.map(url => {

                if (url.short_url === shortCode) {

                    return {

                        ...url,

                        clickCount: (url.clickCount || 0) + 1

                    };

                }

                return url;

            });

            saveUrls(updatedUrls);

            window.location.href = selectedUrl.original_url;

        }

    }, [shortCode]);

    return (

        <div className="home-container">

            {selectedUrl?.isDisabled ? (

                <h2>This short URL has been disabled.</h2>

            ) : selectedUrl ? (

                <h2>Redirecting...</h2>

            ) : (

                <>

                    <h2>Short URL not found</h2>

                    <Link to="/">
                        Go Home
                    </Link>

                </>

            )}

        </div>

    );

}

export default RedirectPage;