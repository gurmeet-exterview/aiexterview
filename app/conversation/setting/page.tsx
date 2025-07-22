"use client";

import React, { useState } from "react";
import Setting from "@/components/ui/conversational-setting";
import Sidebar from "@/components/ui/CollSide";

export default function UI(): React.ReactElement {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(Sidebar, { isCollapsed, setIsCollapsed }),
    React.createElement(
      "div",
      {
        className: `flex flex-col min-h-screen transition-all duration-300 ${
          isCollapsed ? "ml-16" : "ml-64"
        }`,
      },
      React.createElement(Setting)
    )
  );
}
