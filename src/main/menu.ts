import { Menu, app } from "electron";

export function registerAppMenu(): void {
  const template: Electron.MenuItemConstructorOptions[] = [
    {
      label: "Cozy Pomodoro",
      submenu: [
        { role: "about" },
        { type: "separator" },
        { role: "quit" }
      ]
    },
    {
      label: "View",
      submenu: [
        { role: "reload" },
        { role: "toggleDevTools" },
        { type: "separator" },
        { role: "resetZoom" },
        { role: "zoomIn" },
        { role: "zoomOut" },
        { type: "separator" },
        { role: "togglefullscreen" }
      ]
    }
  ];

  if (process.platform === "darwin") {
    template[0].label = app.name;
  }

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}
