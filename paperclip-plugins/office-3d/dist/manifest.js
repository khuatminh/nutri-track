const manifest = {
  id: "qlda.office-3d",
  apiVersion: 1,
  version: "0.1.0",
  displayName: "Văn phòng 3D",
  description: "Văn phòng 3D trực tiếp của công ty: agent ngồi vào bàn khi chạy, giao việc ngay trong văn phòng, và AI dựng phong cách văn phòng theo mô tả.",
  author: "QLDA Agent Co.",
  categories: ["ui"],
  capabilities: ["ui.page.register", "ui.sidebar.register", "plugin.state.read", "plugin.state.write"],
  entrypoints: { worker: "dist/worker.js", ui: "dist/ui" },
  ui: {
    slots: [
      { type: "page", id: "office-page", displayName: "Văn phòng 3D", exportName: "OfficePage", routePath: "office" },
      { type: "sidebar", id: "office-link", displayName: "Văn phòng 3D", exportName: "OfficeSidebarLink" },
    ],
  },
};

export default manifest;
