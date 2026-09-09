import { Avatar, Image, Modal } from "@mantine/core";
import { useState } from "react";

const ImageView = ({ src, alt = "Image", fallback }) => {
  const [opened, setOpened] = useState(false);

  return (
    <>
      {/* Table Image */}
      <Avatar
        src={src}
        radius="sm"
        size="md"
        style={{
          cursor: src ? "pointer" : "default",
        }}
        onClick={() => {
          if (src) {
            setOpened(true);
          }
        }}
      >
        {fallback}
      </Avatar>

      {/* Image Preview Modal */}
      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        centered
        size="auto"
        padding={8}
        withCloseButton
        title="Image Preview"
        overlayProps={{
          backgroundOpacity: 0.75,
          blur: 3,
        }}
      >
        <Image
          src={src}
          alt={alt}
          fit="contain"
          style={{
            width: "80vw",
            maxWidth: "80vw",
            maxHeight: "80vh",
          }}
        />
      </Modal>
    </>
  );
};

export default ImageView;
