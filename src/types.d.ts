// The OpenAPI theme has no type declarations for these modules.
declare module '@theme/ApiExplorer/Body/slice' {
  export function setStringRawBody(body: string): {type: string; payload: string};
}

declare module '@theme/ApiExplorer/Server/slice' {
  export function setServer(server: string): {type: string; payload: string};
}

declare module '@theme/ApiItem/hooks' {
  type Server = {url: string};
  type State = {server: {value?: Server; options?: Server[]}};

  export function useTypedDispatch(): (action: {type: string}) => void;
  export function useTypedSelector<T>(selector: (state: State) => T): T;
}
