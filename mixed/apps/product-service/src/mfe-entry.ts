import "./styles.css";
import { mount, unmount as svelteUnmount } from "svelte";
import ProductCatalog from "./components/ProductCatalog.svelte";
import ProductDetail from "./components/ProductDetail.svelte";
import { registerMFE } from "shared";

// ProductCatalog mount/unmount adapter
// When called with a numeric props argument, mount ProductDetail instead
let currentInstance: Record<string, any> | null = null;

registerMFE("product-service/ProductCatalog", {
  mount(container: HTMLElement, props?: any) {
    if (typeof props === "number") {
      // Mount ProductDetail with the product ID
      currentInstance = mount(ProductDetail, {
        target: container,
        props: { productId: props },
      });
    } else {
      currentInstance = mount(ProductCatalog, { target: container });
    }
  },
  unmount() {
    if (currentInstance) {
      svelteUnmount(currentInstance);
      currentInstance = null;
    }
  },
});

// Also register ProductDetail separately for direct use
let detailInstance: Record<string, any> | null = null;

registerMFE("product-service/ProductDetail", {
  mount(container: HTMLElement, props?: any) {
    detailInstance = mount(ProductDetail, {
      target: container,
      props: { productId: typeof props === "number" ? props : 0 },
    });
  },
  unmount() {
    if (detailInstance) {
      svelteUnmount(detailInstance);
      detailInstance = null;
    }
  },
});
