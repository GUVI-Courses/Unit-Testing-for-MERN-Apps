import React, { useState } from "react";
import ProductForm from "./ProductForm";
import ProductList from "./ProductList";
export default function ProductPage() {
    const [refreshFlag, setRefreshFlag] = useState(false);
    const handleCreated = () => {
        setRefreshFlag(prev => !prev);
    }

    return (
        <>
            <div className="outer-container">
                <div className="form-wrapper">
                    <ProductForm onCreated={handleCreated} />
                </div>
                <div className="list-wrapper">
                    <ProductList refreshFlag={refreshFlag} />
                </div>
            </div>

            <style jsx>
                {
                    `
                        .outer-container{
                            max-width:700px;
                            margin:40px auto;
                            padding:30px 40px;
                            background:#f9fafb;
                            border-radius:16px;
                            display:flex,
                            flex-direction:column;
                            gap:30px
                        }
                        .list-wrapper{
                            width:100%;
                        }
                        ul,li{
                            list-style-type:none;
                        }
                    `
                }
            </style>
        </>
    )
}