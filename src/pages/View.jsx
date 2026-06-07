import React from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaHeartCirclePlus } from "react-icons/fa6";
import { FaCartPlus } from "react-icons/fa";
import { addtowishlist } from "../Redux/Slices/wishlistSlice";
import { addToCart } from "../Redux/Slices/cartSlice";
import { Container, Row, Col, Button } from "react-bootstrap";

function View() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { products } = useSelector((state) => state.product);
  const wishlist = useSelector((state) => state.wishlist);
  const cart = useSelector((state) => state.cart);

  const singleProduct = products.find((item) => item.id === Number(id));

  if (!singleProduct) {
    return <h3 className="text-center mt-5">Product not found</h3>;
  }

  const handleaddtowishlist = () => {
    const existingProduct = wishlist.find(
      (pro) => pro.id === singleProduct.id
    );

    if (existingProduct) {
      alert("Product already in wishlist");
    } else {
      dispatch(addtowishlist(singleProduct));
    }
  };

  const handleaddtocart = () => {
    const existingProduct = cart.find(
      (pro) => pro.id === singleProduct.id
    );

    dispatch(addToCart(singleProduct));

    if (existingProduct) {
      alert("Product quantity incremented");
    }
  };

  return (
    <Container fluid className="py-4">
      <Row className="align-items-center g-4">
        {/* IMAGE SECTION */}
        <Col xs={12} md={6} className="text-center">
          <img
            src={singleProduct.thumbnail}
            alt={singleProduct.title}
            className="img-fluid rounded shadow"
            style={{
              maxHeight: "400px",
              objectFit: "contain",
            }}
          />
        </Col>

        {/* DETAILS SECTION */}
        <Col xs={12} md={6}>
          <h3 className="fw-bold">{singleProduct.title}</h3>

          <h4 className="text-success">
            ${singleProduct.price}
          </h4>

          <p className="text-muted">{singleProduct.description}</p>

          {/* BUTTONS */}
          <div className="d-flex gap-3 mt-4 flex-wrap">
            <Button
              variant="light"
              onClick={handleaddtowishlist}
              className="d-flex align-items-center gap-2"
            >
              <FaHeartCirclePlus color="red" />
              Wishlist
            </Button>

            <Button
              variant="success"
              onClick={handleaddtocart}
              className="d-flex align-items-center gap-2"
            >
              <FaCartPlus />
              Add to Cart
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default View;