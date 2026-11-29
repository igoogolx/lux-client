import { TRANSLATION_KEY } from "@/i18n/locales/key.ts";
import type { RJSFSchema } from "@rjsf/utils";

export const SOCKS5_SCHEMA: RJSFSchema = {
  type: "object",
  required: ["server", "port"],
  properties: {
    name: {
      type: "string",
      title: TRANSLATION_KEY.FORM_NAME,
    },
    server: {
      type: "string",
      title: TRANSLATION_KEY.FORM_SERVER,
    },
    port: {
      type: "number",
      title: TRANSLATION_KEY.FORM_PORT,
    },
    username: {
      type: "string",
      title: TRANSLATION_KEY.FORM_USERNAME,
    },
    password: {
      type: "string",
      title: TRANSLATION_KEY.FORM_PASSWORD,
    },
    "skip-cert-verify": {
      type: "boolean",
      title: TRANSLATION_KEY.SKIP_CERT_VERIFY,
    },
    tls: {
      type: "boolean",
      title: TRANSLATION_KEY.TLS,
    },
    udp: {
      type: "boolean",
      title: TRANSLATION_KEY.FORM_UDP,
    },

    "name-cert-verify": {
      type: "string",
      title: TRANSLATION_KEY.NAME_CERT_VERIFY,
    },
    fingerprint: {
      type: "string",
      title: TRANSLATION_KEY.FORM_FINGERPRINT,
    },
    certificate: {
      type: "string",
      title: TRANSLATION_KEY.FORM_CERTIFICATE,
    },
    "private-key": {
      type: "string",
      title: TRANSLATION_KEY.FORM_PRIVATE_KEY,
    },
  },
};
