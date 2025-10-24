import { Col, Container, Row, Card } from "react-bootstrap";
import event1 from "./assets/event-1.jpg";
import event2 from "./assets/event-2.jpg";
import event3 from "./assets/event-3.jpg";
import event4 from "./assets/event-4.jpg";
import event5 from "./assets/event-5.jpg";
import event6 from "./assets/event-6.jpg";

export default function New() {
  const newLists = [
    {
      id: 1,
      title:
        "Woman bakes expletive-laden pies to ‘get a rise’ out of her grandmother in annual tradition",
      description:
        "“What started as a means to get a rise out of my Grammy has snowballed into a weird family tradition,” wrote Jess Lydon.",
      images: event1,
    },
    {
      id: 2,
      title:
        "Martha Stewart shows off her 30 pies after canceled Thanksgiving dinner plans",
      description:
        "Queen of Thanksgiving Martha Stewart may not be hosting a turkey dinner this year but fret not, she will still be celebrating with literally 30 pies.",
      images: event2,
    },
    {
      id: 3,
      title: "Burger King is testing a new breakfast sandwich",
      description: "This is a win for the flatbread fans.",
      images: event3,
    },
    {
      id: 4,
      title: "Popeyes permanently adds chicken wings to its menu",
      description: "And you can get ’em in five different flavors.",
      images: event4,
    },
    {
      id: 5,
      title: "Top salmon with a sizzling mix of aromatics and spices",
      description:
        "Tadka is a ubiquitous South Asian technique that adds a dramatic last-minute coat of flavor.",
      images: event5,
    },
    {
      id: 6,
      title: "80 Christmas dinner ideas for the ultimate holiday feast",
      description:
        "Build the perfect Christmas menu with these delicious recipes.",
      images: event6,
    },
    // {
    //   id: 7,
    //   title: "How to make the easiest prime rib roast for the holidays",
    //   description:
    //     "Use these tips and tricks to make a juicy and amazingly delicious prime rib roast.",
    //   images: event7,
    // },
    // {
    //   id: 8,
    //   title: "Turn leftover turkey into a flavorful Waldorf salad",
    //   description:
    //     "This light, bright turkey salad is the best post-Thanksgiving lunch.",
    //   images: event8,
    // },
  ];

  return (
    <Row>
      <h1 className="text-danger">New Category</h1>
      {newLists.map((list) => (
        <Col key={list.id} md={3}>
          <Card className="h-100 shadow-sm">
            {/* Card.Img: Hiển thị hình ảnh tin tức */}
            <Card.Img
              variant="top"
              src={list.images}
              // Sử dụng style cố định chiều cao và căn chỉnh ảnh
              // style={{ height: "180px", objectFit: "cover" }}
            />

            <Card.Body>
              {/* Tiêu đề Tin tức */}
              <Card.Title className="fs-6 ">{list.title}</Card.Title>

              {/* Mô tả ngắn */}
              <Card.Text className="text-muted small">
                {list.description}
              </Card.Text>
              <Card.Text className="text-primary text-decoration-underline">
                {list.title}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}
