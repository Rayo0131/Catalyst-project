import Carousel from 'react-bootstrap/Carousel';
import slider1 from '../assets/slider-1.jpg';
import slider2 from '../assets/slider-b.jpg';
import slider3 from '../assets/slider-a.jpg';
import slider4 from '../assets/slider2.jpg';


function Hero() {
  return (
    <Carousel fade>
      <Carousel.Item>
        <img src={slider1} />
        <Carousel.Caption>
          <h3>Catalyst-X Leadership & Entrepreneurship Summit 2026</h3>
          <p>Catalyst-X Leadership & Entrepreneurship Summit 2026.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img src={slider2} />
        <Carousel.Caption>
          <h3>Where Leaders Are Built and Ideas Become Reality</h3>
          <p>Gain insights from top industry leaders, learn practical strategies, and connect with a 
network of innovators shaping Africa’s future.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img src={slider3} />
        <Carousel.Caption>
          <h3>Don’t Miss Africa’s Most Impactful Leadership Event</h3>
          <p>
            From powerful keynote sessions to networking opportunities, Catalyst-X is your gateway 
to growth, innovation, and opportunity..
          </p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img src={slider4} />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Hero;