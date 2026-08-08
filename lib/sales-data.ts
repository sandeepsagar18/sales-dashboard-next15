export type SalesPoint = {
  month: string;
  sales: number;
};

// Small portfolio/demo dataset. The Kaggle source below contains synthetic
// sales records spanning 2022–2024; these monthly values are mocked for the UI.
export const salesByYear: Record<2022 | 2023 | 2024, SalesPoint[]> = {
  2022: [
    { month: "Jan", sales: 72000 },
    { month: "Feb", sales: 78000 },
    { month: "Mar", sales: 84000 },
    { month: "Apr", sales: 91000 },
    { month: "May", sales: 97000 },
    { month: "Jun", sales: 103000 },
    { month: "Jul", sales: 99000 },
    { month: "Aug", sales: 108000 },
    { month: "Sep", sales: 112000 },
    { month: "Oct", sales: 121000 },
    { month: "Nov", sales: 133000 },
    { month: "Dec", sales: 149000 },
  ],
  2023: [
    { month: "Jan", sales: 89000 },
    { month: "Feb", sales: 94000 },
    { month: "Mar", sales: 101000 },
    { month: "Apr", sales: 110000 },
    { month: "May", sales: 117000 },
    { month: "Jun", sales: 125000 },
    { month: "Jul", sales: 119000 },
    { month: "Aug", sales: 131000 },
    { month: "Sep", sales: 137000 },
    { month: "Oct", sales: 148000 },
    { month: "Nov", sales: 162000 },
    { month: "Dec", sales: 181000 },
  ],
  2024: [
    { month: "Jan", sales: 108000 },
    { month: "Feb", sales: 114000 },
    { month: "Mar", sales: 121000 },
    { month: "Apr", sales: 130000 },
    { month: "May", sales: 139000 },
    { month: "Jun", sales: 147000 },
    { month: "Jul", sales: 143000 },
    { month: "Aug", sales: 156000 },
    { month: "Sep", sales: 164000 },
    { month: "Oct", sales: 178000 },
    { month: "Nov", sales: 195000 },
    { month: "Dec", sales: 219000 },
  ],
};
