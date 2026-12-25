// The OpenAPI theme has no type declarations for these modules.
declare module '@theme/ApiExplorer/Body/slice' {
  export function setStringRawBody(body: string): {type: string; payload: string};
}

declare module '@theme/ApiItem/hooks' {
  export function useTypedDispatch(): (action: {type: string}) => void;
}
