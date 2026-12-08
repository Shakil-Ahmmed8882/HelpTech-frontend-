import { Button } from "@nextui-org/button";
import type { ModalProps } from "@nextui-org/modal";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  useDisclosure,
} from "@nextui-org/modal";

import { ReactNode } from "react";

interface Iprops {
  buttonText: string;
  title?: string;
  children: ReactNode;
  buttonClassName?: string;
  modalSize?: ModalProps["size"];
}

export const HTModal = ({
  buttonText,
  title,
  children,
  buttonClassName,
  modalSize,
}: Iprops) =>  {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  return (
    <>
      <Button className={buttonClassName} onPress={onOpen}>{buttonText}</Button>
      <Modal className="py-4" isOpen={isOpen} onOpenChange={onOpenChange} scrollBehavior="inside" size={modalSize}>
        <ModalContent>
          {(onClose) => (
            <>
              {title ? <ModalHeader className="flex flex-col gap-1">{title}</ModalHeader> : null}
              <ModalBody>{children}</ModalBody>
              {/* <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Close
                </Button>
                <Button color="primary" onPress={onClose}>
                  Action
                </Button>
              </ModalFooter> */}
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
