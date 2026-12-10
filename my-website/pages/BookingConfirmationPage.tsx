// ds-page-plan: docs/plans/pages/Airbnb.md 53f9c1e8a4eb3a0fe413258b0eb232381189f38f3c3c74d88c57bd78571bc844
import { Card } from "@/components/Card";
import { Navigation } from "@/components/Navigation";
import "./BookingConfirmationPage.css";

export default function BookingConfirmationPage() {

  return (<main className="page-BookingConfirmation"><section className="page-BookingConfirmation__header" data-section="header"><Navigation key="nav" type={"Main Navigation"}></Navigation></section><section className="page-BookingConfirmation__content" data-section="content"><Card key="card">{"Booking confirmed"}</Card></section></main>);
}
