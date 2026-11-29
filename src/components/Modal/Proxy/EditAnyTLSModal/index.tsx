import { type ReactNode } from "react";

import { PasswordWidget } from "@/components/Core";
import {
  EDIT_PROXY_MODAL_MODE,
  EditProxyModal,
} from "@/components/Modal/Proxy/EditProxyModal";
import type { UiSchema } from "@rjsf/utils";
import { type Anytls, ProxyTypeEnum } from "lux-js-sdk";
import { ANY_TLS_SCHEMA } from "@/components/Modal/Proxy/schema";

const uiSchema: UiSchema = {
  password: {
    "ui:widget": PasswordWidget,
    "ui:autocomplete": "off",
  },
};

type EditAnytlsModalProps = {
  onClose: () => void;
  initialValue?: Anytls;
  isSelected?: boolean;
};

const INIT_DATA: Anytls = {
  type: ProxyTypeEnum.Anytls,
  id: "",
  name: "",
  server: "",
  password: "",
  port: 1080,
};

export function EditAnyTLSModal(props: EditAnytlsModalProps): ReactNode {
  const { initialValue, isSelected, onClose } = props;

  const mode = initialValue
    ? EDIT_PROXY_MODAL_MODE.EDIT
    : EDIT_PROXY_MODAL_MODE.ADD;

  return (
    <EditProxyModal
      onClose={onClose}
      initialValue={initialValue || INIT_DATA}
      schema={ANY_TLS_SCHEMA}
      uiSchema={uiSchema}
      isSelected={isSelected}
      mode={mode}
    />
  );
}
