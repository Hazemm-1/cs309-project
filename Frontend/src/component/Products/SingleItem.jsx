import { useParams, useNavigate } from "react-router";

function SingleItem() {

    const { id } = useParams();
    const navigate = useNavigate();

    // Get products
    const products = JSON.parse(
        localStorage.getItem("unitrade_products") || "[]"
    );

    // Find selected product
    const product = products.find(
        (item) => String(item.id) === id
    );

    if (!product) {
        return (
            <div className="container text-center mt-5">
                <h2>Product Not Found</h2>

                <button
                    className="btn btn-primary"
                    onClick={() => navigate("/Profile")}
                >
                    Back to Profile
                </button>
            </div>
        );
    }

    return (
        <div className="container mt-5">

            <button
                className="btn btn-secondary mb-4"
                onClick={() => navigate(-1)}
            >
                Back
            </button>

            <div className="card shadow p-4">

                <h2>{product.name}</h2>

                <h4 className="text-primary">
                    {product.price} EGP
                </h4>

                <hr />

                <p>
                    <strong>Category:</strong>
                    {" "}{product.category}
                </p>

                <p>
                    <strong>Description:</strong>
                    {" "}{product.description}
                </p>

                <hr />

                <button
                    className="btn btn-primary me-2"
                    onClick={() => alert("Added to Cart")}
                >
                    Add to Cart
                </button>

                <button
                    className="btn btn-outline-primary"
                    onClick={() => alert("Contact Seller")}
                >
                    Contact Seller
                </button>

            </div>

        </div>
    );
}

export default SingleItem;