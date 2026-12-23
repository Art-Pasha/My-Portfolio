import { PortfolioApp } from "@/components/PortfolioApp";
import { getPortfolioData } from "@/lib/portfolio";

export default function HomePage() {
  const data = getPortfolioData();
  return <PortfolioApp data={data} />;
}
