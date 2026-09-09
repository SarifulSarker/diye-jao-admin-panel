import { Drawer } from "@mantine/core";
import React from "react";

const CustomDrawer = ({
  open,
  setOpen,
  setSelected,
  drawerContent,
  drawerTitle,
}) => {
  return (
    <div>
      <Drawer
        opened={open}
        onClose={() => {
          setSelected(null);
          setOpen(false);
        }}
        title={drawerTitle}
        position="right"
        // closeOnClickOutside={false}
      >
        {drawerContent}
      </Drawer>
    </div>
  );
};

export default CustomDrawer;
