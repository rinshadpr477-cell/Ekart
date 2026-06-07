import React, { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";
import { fetchProduct } from "../Redux/Slices/productSlice";
import { useDispatch, useSelector } from "react-redux";
import { Spinner, Container, Row, Col } from "react-bootstrap";
import Pagination from "../components/Pagination";

function Home() {
  const { loading, products, error } = useSelector((state) => state.product);
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);

  const cardPerPage = 6;
  const endingIndex = currentPage * cardPerPage;
  const startingIndex = endingIndex - cardPerPage;

  const currentProducts = products?.slice(startingIndex, endingIndex) || [];

  useEffect(() => {
    dispatch(fetchProduct());
  }, [dispatch]);

  return (
    <Container fluid className="py-4">
      {loading ? (
        <div className="text-center my-5">
          <Spinner animation="border" variant="warning" />
        </div>
      ) : (
        <>
          <Row className="g-4 justify-content-center">
            {currentProducts.length > 0 ? (
              currentProducts.map((pro) => (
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

                      <Link to={`/view/${pro.id}`}>View More</Link>
                    </Card.Body>
                  </Card>
                </Col>
              ))
            ) : (
              <div className="text-center my-5 text-danger">
                {error ? error : "No Products Found"}
              </div>
            )}
          </Row>

          <div className="d-flex justify-content-center mt-4">
            <Pagination
              cardPerPage={cardPerPage}
              totalProducts={products?.length}
              setCurrentPage={setCurrentPage}
              currentPage={currentPage}
            />
          </div>
        </>
      )}
    </Container>
  );
}

export default Home;