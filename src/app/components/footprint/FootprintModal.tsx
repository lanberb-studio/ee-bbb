import { type FC, useCallback } from "react";
import { useGlobalStore } from "../../hooks/useGlobalStore";
import { Box } from "../Box";
import { Modal } from "../Modal";
import { Stack, StackItem } from "../Stack";

export const FootprintModal: FC = () => {
  const dialogStore = useGlobalStore();

  const handleOnRequestClose = useCallback(() => {
    dialogStore.closeCreateStickerModal();
  }, [dialogStore]);

  return (
    <Modal isOpen={dialogStore.isOpenCreateStickerModal} onRequestClose={handleOnRequestClose}>
      <Stack direction="column" height="100%">
        <StackItem grow={1}>
          <Stack height="100%">
            <StackItem grow={1} shrink={0}>
              あいうえお
            </StackItem>
            <StackItem grow={0} shrink={0}>
              あいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえおあいうえお
            </StackItem>
          </Stack>
        </StackItem>

        <StackItem grow={0} shrink={0}>
          <Box height={80} />
        </StackItem>
      </Stack>
    </Modal>
  );
};
