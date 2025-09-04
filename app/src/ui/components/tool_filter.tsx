import { twMerge } from "tailwind-merge";
import { Button, Form, Menu, MenuButton, MenuList } from "./components";
import React, { createContext, useContext, useEffect, useState } from "react";
import { Product as ProductCore } from "@/lib/lib";
type Product = Omit<
  Omit<ProductCore, "category_relations">,
  "function_relations"
>;

export interface FilterState {
  showFree: boolean;
  showPaid: boolean;
  showFreemium: boolean;
  showActiveDeals: boolean;

  editorsChoice: boolean;
  featured: boolean;
  verified: boolean;
  popular: boolean;

  enable: {
    curation: boolean;
    price: boolean;
  };
}
interface ToolFilterState {
  state: FilterState;
}

interface ToolFilterContextType {
  filterState: ToolFilterState;
  setFilterState: React.Dispatch<React.SetStateAction<ToolFilterState>>;
}

const ToolFilterContext = createContext<ToolFilterContextType | undefined>(
  undefined
);

export const ToolFilterProvider: React.FC<{
  children: React.ReactNode;
  enable: {
    price: boolean;
    curation: boolean;
  };
}> = (props) => {
  const [filterState, setFilterState] = useState<ToolFilterState>({
    state: {
      showActiveDeals: true,
      showFree: true,
      showFreemium: true,
      showPaid: true,
      editorsChoice: true,
      featured: true,
      verified: true,
      popular: true,
      enable: props.enable,
    },
  });

  return (
    <ToolFilterContext.Provider value={{ filterState, setFilterState }}>
      {props.children}
    </ToolFilterContext.Provider>
  );
};

export const useToolFilter = () => {
  const context = useContext(ToolFilterContext);
  if (context === undefined) {
    throw new Error("useToolFilter must be used within a ToolFilterProvider");
  }
  return context;
};

const ToolFilterList: React.FC<{
  toolList: Product[];
  children: (filteredTools: Product[]) => React.ReactNode;
}> = (props) => {
  const { filterState } = useToolFilter();
  const pricingFilter = (p: Product, f: FilterState) =>
    (f.showActiveDeals && p.pricing_mode?.value === "active_deals") ||
    (f.showFree && p.pricing_mode?.value === "free") ||
    (f.showFreemium && p.pricing_mode?.value === "freemium") ||
    (f.showPaid && p.pricing_mode?.value === "paid");

  const curationFilter = (p: Product, f: FilterState) =>
    (f.editorsChoice && p.editor_choice) ||
    (f.featured && p.featured) ||
    (f.verified && p.verified) ||
    (f.popular && p.popular);

  const filterToolArray = (p: Product[], f: FilterState) =>
    p
      .filter((e) =>
        filterState.state.enable.price ? pricingFilter(e, f) : true
      )
      .filter((e) =>
        filterState.state.enable.curation ? curationFilter(e, f) : true
      );

  return (
    <>{props.children(filterToolArray(props.toolList, filterState.state))}</>
  );
};
export default ToolFilterList;

export const ToolFilterMenu = () => {
  const { filterState, setFilterState } = useToolFilter();

  return (
    <Menu>
      {({ isOpen }) => (
        <>
          <MenuButton>
            <Button.Primary
              text="Filter"
              size="sm"
              className={twMerge(isOpen ? "bg-primary-dark" : "bg-primary")}
            />
          </MenuButton>
          <MenuList>
            <Form.Filter
              className="p-5"
              onSubmit={async (data) => {
                setFilterState({ ...filterState, state: data });
              }}
              value={filterState.state}
              enable={filterState.state.enable}
            />
          </MenuList>
        </>
      )}
    </Menu>
  );
};
