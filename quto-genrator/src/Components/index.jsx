import React, { useState, useEffect } from "react";
import { Button } from "antd";
import { Twitter } from "lucide-react";

const Index = () => {
    const API_URL = "https://api.quotable.io/random";

    // quote ko store karne ke liye state
    const [quote, setQuote] = useState(null);
    const [loading, setLoading] = useState(true);

    // fetch function
    async function getQuote() {
        try {
          setLoading(true);
          const response = await fetch(API_URL);
          const data = await response.json();
          setQuote(data);
          setLoading(false);
        } catch (err) {
          console.error(err);
          setLoading(false);
        }
        // fetch("https://zenquotes.io/api/random")
        //     .then((res) => res.json())
        //     .then(([quote]) => {
        //         console.log(quote.q, "—", quote.a);
        //     })
        //     .catch(console.error);

    }

    // first time load pe API call
    useEffect(() => {
        getQuote();
    }, []);

    return (
        <div className="flex justify-center items-center h-screen bg-gradient-to-r from-cyan-400 to-blue-500">
            <div className="content bg-white w-[500px] min-h-[200px] p-8 rounded-lg shadow-lg text-center">
                <p className="mt-2 text-2xl text-black font-['Epunda_Slab']">
                    Quote of the Day
                </p>
                <hr className="my-4 border-blue-500" />

                {loading ? (
                    <blockquote className="text-xl text-gray-500">Loading...</blockquote>
                ) : (
                    <>
                        <blockquote className="text-xl text-gray-800">
                            {quote.content}
                        </blockquote>
                        <p className="block text-right mt-2 text-gray-600">
                            — {quote.author}
                        </p>
                    </>
                )}

                <div className="btns text-center mt-5 gap-3">
                    <Button
                        type="primary"
                        shape="round"
                        className="rounded-2xl"
                        onClick={getQuote}
                    >
                        New Quote
                    </Button>

                    <Button
                        icon={<Twitter />}
                        shape="round"
                        className="ml-2"
                        onClick={() =>
                            window.open(
                                `https://twitter.com/intent/tweet?text=${encodeURIComponent(
                                    `"${quote?.content}" — ${quote?.author}`
                                )}`
                            )
                        }
                    >
                        Tweet
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Index;
