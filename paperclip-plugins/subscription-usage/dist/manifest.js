const manifest = {
  id: "qlda.subscription-usage",
  apiVersion: 1,
  version: "0.1.0",
  displayName: "Subscription Usage",
  description: "Giới hạn 5 giờ / tuần và thống kê token của các gói Claude, ChatGPT/Codex đăng nhập trên máy này (giống Orca).",
  author: "QLDA Agent Co.",
  categories: ["ui"],
  capabilities: ["ui.dashboardWidget.register", "ui.page.register", "ui.sidebar.register"],
  entrypoints: { worker: "dist/worker.js", ui: "dist/ui" },
  ui: {
    slots: [
      { type: "dashboardWidget", id: "usage-widget", displayName: "Subscription usage", exportName: "UsageWidget" },
      { type: "page", id: "usage-page", displayName: "Usage", exportName: "UsagePage", routePath: "usage" },
      { type: "sidebar", id: "usage-link", displayName: "Usage", exportName: "UsageSidebarLink" },
    ],
  },
};

export default manifest;
