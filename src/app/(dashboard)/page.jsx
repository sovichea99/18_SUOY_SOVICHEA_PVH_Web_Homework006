import CustomerHomepageCardComponent from "../components/CustomerHomepageCardComponent";
import ProductHomepageCardComponent from "../components/ProductHomepageCardComponent";

export default function Home() {
  return (
    <div className="flex justify-center w-full gap-10 mt-3">
      <ProductHomepageCardComponent />
      <CustomerHomepageCardComponent />
    </div>
  );
}
