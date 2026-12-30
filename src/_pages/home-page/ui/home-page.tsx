import OurProducts from "./section/ourProduct";

export function HomePage() {
  return (
    <div className="p-10  font-semibold text-xl">
      <p >Welcome to the E-commerce Store <br/> Browse our products and enjoy shopping!</p>
      <OurProducts/>
    </div>
  );
}
