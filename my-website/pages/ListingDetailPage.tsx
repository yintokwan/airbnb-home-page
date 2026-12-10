// ds-page-plan: docs/plans/pages/Airbnb.md 53f9c1e8a4eb3a0fe413258b0eb232381189f38f3c3c74d88c57bd78571bc844
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Navigation } from "@/components/Navigation";
import "./ListingDetailPage.css";

export default function ListingDetailPage() {

  return (<main className="page-ListingDetail"><section className="page-ListingDetail__header" data-section="header"><Navigation key="nav" type={"Main Navigation"}></Navigation></section><section className="page-ListingDetail__content" data-section="content"><Card key="card">{"Listing details"}</Card></section><section className="page-ListingDetail__actions" data-section="actions"><Button key="reserve" variant={"primary"}>{"Reserve"}</Button></section></main>);
}
