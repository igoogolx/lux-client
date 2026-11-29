import { type ReactNode } from "react";

import { PasswordWidget } from "@/components/Core";
import {
  EDIT_PROXY_MODAL_MODE,
  EditProxyModal,
} from "@/components/Modal/Proxy/EditProxyModal";
import { SOCKS5_SCHEMA } from "@/components/Modal/Proxy/schema";
import type { UiSchema } from "@rjsf/utils";
import { ProxyTypeEnum, type Socks5 } from "lux-js-sdk";

const uiSchema: UiSchema = {
  password: {
    "ui:widget": PasswordWidget,
    "ui:autocomplete": "off",
  },
};

type EditSocks5ModalProps = {
  onClose: () => void;
  initialValue?: Socks5;
  isSelected?: boolean;
};

const INIT_DATA: Socks5 = {
  type: ProxyTypeEnum.Socks5,
  id: "",
  name: "",
  server: "",
  password: "",
  username: "",
  port: 1080,
  udp: false,
  tls: false,
  "skip-cert-verify": false,
  fingerprint: "",
  certificate: "",
  "private-key": "",
};

export function EditSocks5Modal(props: EditSocks5ModalProps): ReactNode {
  const { initialValue, isSelected, onClose } = props;

  const mode = initialValue
    ? EDIT_PROXY_MODAL_MODE.EDIT
    : EDIT_PROXY_MODAL_MODE.ADD;

  return (
    <EditProxyModal
      onClose={onClose}
      initialValue={initialValue || INIT_DATA}
      schema={SOCKS5_SCHEMA}
      uiSchema={uiSchema}
      isSelected={isSelected}
      mode={mode}
    />
  );
}
