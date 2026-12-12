import Parse from "parse";

const applicationId = import.meta.env.VITE_BACK4APP_APPLICATION_ID;
const javascriptKey = import.meta.env.VITE_BACK4APP_JAVASCRIPT_KEY;
const serverURL =
  import.meta.env.VITE_BACK4APP_SERVER_URL || "https://parseapi.back4app.com/";

export const isBack4AppConfigured = Boolean(applicationId && javascriptKey);

if (isBack4AppConfigured) {
  Parse.initialize(applicationId, javascriptKey);
  Parse.serverURL = serverURL;
} else {
  const missing = [
    !applicationId && "VITE_BACK4APP_APPLICATION_ID",
    !javascriptKey && "VITE_BACK4APP_JAVASCRIPT_KEY",
  ].filter(Boolean);

  console.error(
    `[Back4App] Missing configuration: ${missing.join(", ")}. Add them to .env.local or GitHub Secrets and rebuild.`,
  );
}

export function getBack4App() {
  if (!isBack4AppConfigured) {
    throw new Error("Back4App is not configured (missing App ID or JS Key).");
  }

  return Parse;
}

export function logParseError(context, err) {
  const reason = err?.code
    ? `(code ${err.code}) ${err.message}`
    : err?.message || String(err);

  console.error(`[Back4App] ${context} failed: ${reason}`);
}

export function createOwnerWritePublicReadACL(ParseInstance, currentUser) {
  const acl = new ParseInstance.ACL(currentUser);
  acl.setPublicReadAccess(true);
  acl.setPublicWriteAccess(false);
  return acl;
}
