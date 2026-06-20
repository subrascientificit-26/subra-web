export const ADMIN_TABLE_PER_PAGE = 5;
export const ADMIN_TABLE_PAGE_OPTIONS = [5, 10, 15, 20];
export const PAGINATION_VISIBLE_PAGES = 5;

/** Default props shared by all admin list tables */
export const ADMIN_TABLE_DEFAULTS = {
  paginationPerPage: ADMIN_TABLE_PER_PAGE,
  fixedPageSize: true,
  showRowIndex: true,
} as const;

/** Shared table color tokens — used by DataTable and TableSkeleton */
export const TABLE_THEME = {
  wrapper:
    "rounded-2xl border border-slate-800/80 overflow-hidden shadow-2xl bg-[#0b1329]/30 backdrop-blur-md",
  headBg: "#111a36",
  headText: "#94a3b8",
  rowBg: "#0b1329",
  rowHover: "#111c40",
  rowText: "#f1f5f9",
  rowBorder: "#1e293b",
  paginationBg: "#0b1329",
  emptyBg: "#090f1c",
  skeletonBase: "#1e293b",
  skeletonHighlight: "#334155",
} as const;

export const ADMIN_TABLE_STYLES = {
  table: { style: { backgroundColor: "transparent" } },
  rows: {
    style: {
      backgroundColor: "#0b1329",
      color: "#f1f5f9",
      minHeight: "68px",
      borderBottomColor: "#1e293b",
      "&:hover": { backgroundColor: "#111c40" },
    },
  },
  headCells: {
    style: {
      backgroundColor: "#111a36",
      color: "#94a3b8",
      fontWeight: "700",
      fontSize: "11px",
      textTransform: "uppercase",
      letterSpacing: "0.05em",
    },
  },
  pagination: {
    style: {
      backgroundColor: "#0b1329",
      color: "#94a3b8",
      borderTop: "1px solid #1e293b",
    },
    pageButtonsStyle: {
      borderRadius: "8px",
      color: "#3b82f6",
      fill: "#3b82f6",
      backgroundColor: "transparent",
      "&:hover:not(:disabled)": {
        backgroundColor: "#1e40af",
        color: "#ffffff",
      },
      "&:disabled": {
        color: "#475569",
        fill: "#475569",
      },
    },
  },
} as const;
