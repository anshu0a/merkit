import "../../../../css/merkit/home/article-css/articleList.css"

import { useState, useEffect } from "react";
import axios from "axios";

const server = import.meta.env.VITE_BACKEND_SERVER;

import OneArticle from "./OneArticle"
import ArticleLoader from "./ArticleLoader"

export default function ArticleList() {

    const [articles, setArticlese] = useState([]);

    const [loading, setLoading] = useState(true);

    const [page, setPage] = useState({
        size: 5,
        page: 0,
        first: true,
        last: false,
        ttlePage: 0,
        empty: false
    });

    useEffect(() => {
        getAllArticle();

    }, []);
    async function getAllArticle() {

        try {

            setLoading(true);

            const response = await axios.get(`${server}/article/all?size=${page.size}&page=${page.page}`);
            const result = response.data;
            setArticlese(result.content);

            setPage((pre) => ({
                ...pre,
                size: result.size,
                page: result.number + 1,
                first: result.first,
                last: result.last,
                ttlePage: result.totalPages,
                empty: result.empty
            }));

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }
    }

    return (
        <div className="articleList isFlex wd">

            {
                loading
                    ?
                    <ArticleLoader qty={3} />
                    :
                    articles.length > 0
                        ?
                        <>
                            {
                                articles.map((data) => (
                                    <OneArticle
                                        key={data.id}
                                        data={data}
                                    />
                                ))
                            }

                            {!page.last &&
                                <button onClick={() => getAllArticle()}>
                                    Load More
                                </button>
                            }
                        </>
                        :
                        <div className="emptyArticle wd isFlex">
                            <img src="/svg/capsule/empty1.svg" alt="" className="img" />
                            <p>No Articles Found</p>
                        </div>
            }

        </div>
    )
}