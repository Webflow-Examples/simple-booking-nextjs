import { BookingFlow } from "./booking/BookingFlow";
import { Chrome } from "./booking/Chrome";
import "./booking/booking.css";

export default function Home() {
  return (
    <Chrome framework="Next.js" repoUrl="https://github.com/Webflow-Examples/simple-booking-nextjs">
      <BookingFlow />
    </Chrome>
  );
}
