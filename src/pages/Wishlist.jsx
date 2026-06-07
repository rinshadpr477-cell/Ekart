import React from "react";
import Card from "react-bootstrap/Card";
import { FaHeartCircleXmark } from "react-icons/fa6";
import { FaCartPlus } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { removeWishlist } from "../Redux/Slices/wishlistSlice";
import { addToCart } from "../Redux/Slices/cartSlice";
import { Container, Row, Col, Button } from "react-bootstrap";

function WishList() {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlist);
  const cart = useSelector((state) => state.cart);

  const handleaddtocart = (singleProduct) => {
    const existingProduct = cart.find(
      (pro) => pro.id === singleProduct.id
    );

    dispatch(addToCart(singleProduct));

    if (existingProduct) {
      alert("Product quantity incremented");
    }

    dispatch(removeWishlist(singleProduct.id));
  };

  return (
    <Container fluid className="py-4">
      <h3 className="text-center mb-4">Wishlist</h3>

      <Row className="g-4 justify-content-center">
        {wishlist.length > 0 ? (
          wishlist.map((pro) => (
            <Col key={pro.id} xs={12} sm={6} md={4} lg={3}>
              <Card
                className="h-100 shadow-sm"
                style={{
                  borderRadius: "12px",
                  textAlign: "center",
                }}
              >
                <Card.Img
                  variant="top"
                  src={pro.thumbnail}
                  style={{
                    height: "200px",
                    objectFit: "cover",
                  }}
                />

                <Card.Body>
                  <Card.Title>
                    {pro.title.length > 15
                      ? pro.title.slice(0, 15) + "..."
                      : pro.title}
                  </Card.Title>

                  <div className="d-flex justify-content-center gap-3 mt-3">
                    {/* REMOVE */}
                    <Button
                      variant="light"
                      onClick={() =>
                        dispatch(removeWishlist(pro.id))
                      }
                    >
                      <FaHeartCircleXmark color="red" />
                    </Button>

                    {/* ADD TO CART */}
                    <Button
                      variant="success"
                      onClick={() => handleaddtocart(pro)}
                    >
                      <FaCartPlus />
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col xs={12}>
            <div className="text-center my-5 text-danger">
              No Products in Wishlist
            </div>
          </Col>
        )}
      </Row>
    </Container>
  );
}

export default WishList;