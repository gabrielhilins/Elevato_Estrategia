import { FeedsClientes } from "./portfolio/FeedsClientes";
import { PortfolioDesign } from "./portfolio/PortfolioDesign";

export { FeedsClientes, PortfolioDesign };

export function Portfolio() {
  return (
    <>
      <FeedsClientes />
      <PortfolioDesign />
    </>
  );
}
