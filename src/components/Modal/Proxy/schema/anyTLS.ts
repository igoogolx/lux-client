import { TRANSLATION_KEY } from "@/i18n/locales/key.ts";
import {
  JLS_OPTS,
  RESTLS_OPTS,
  SHADOW_TLS_OPTIONS,
} from "@/utils/formSchema.ts";
import type { RJSFSchema } from "@rjsf/utils";

export const ANY_TLS_SCHEMA: RJSFSchema = {
  type: "object",
  required: ["server", "port", "password"],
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
    password: {
      type: "string",
      title: TRANSLATION_KEY.FORM_PASSWORD,
    },
    sni: {
      type: "string",
      title: TRANSLATION_KEY.FORM_SNI,
    },
    udp: {
      type: "boolean",
      title: TRANSLATION_KEY.FORM_UDP,
    },
    "client-fingerprint": {
      type: "string",
      title: TRANSLATION_KEY.FORM_CLIENT_FINGERPRINT,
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
    "idle-session-check-interval": {
      type: "number",
      title: TRANSLATION_KEY.FORM_IDLE_SESSION_CHECK_INTERVAL,
    },
    "idle-session-timeout": {
      type: "number",
      title: TRANSLATION_KEY.FORM_IDLE_SESSION_TIMEOUT,
    },
    "client-metadata": {
      type: "string",
      title: TRANSLATION_KEY.CLIENT_METADATA,
    },

    "min-idle-session": {
      type: "number",
      title: TRANSLATION_KEY.FORM_MIN_IDLE_SESSION,
    },

    "skip-cert-verify": {
      type: "boolean",
      title: TRANSLATION_KEY.SKIP_CERT_VERIFY,
    },

    "disable-reuse": {
      type: "boolean",
      title: TRANSLATION_KEY.DISABLE_RESUE,
    },

    alpn: {
      type: "array",
      title: TRANSLATION_KEY.FORM_ALPN,
      items: {
        type: "string",
      },
    },
    "ech-opts": {
      type: "object",
      title: TRANSLATION_KEY.ECH_OPTS,
      properties: {
        enable: {
          type: "boolean",
          title: TRANSLATION_KEY.ENABLE,
        },
        config: {
          type: "string",
          title: TRANSLATION_KEY.CONFIG,
        },
        "query-server-name": {
          type: "string",
          title: TRANSLATION_KEY.QUERY_SERVER_NAME,
        },
      },
    },
    "shadow-tls-opts": SHADOW_TLS_OPTIONS,
    "restls-opts": RESTLS_OPTS,
    "jls-opts": JLS_OPTS,
  },
};
