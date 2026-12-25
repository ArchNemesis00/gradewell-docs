import {useEffect, type ReactNode} from 'react';
import CodeSnippets from '@theme-original/ApiExplorer/CodeSnippets';
import {setStringRawBody} from '@theme/ApiExplorer/Body/slice';
import {setServer} from '@theme/ApiExplorer/Server/slice';
import {useTypedDispatch, useTypedSelector} from '@theme/ApiItem/hooks';

type Props = {
  requestBody?: {content?: Record<string, {example?: unknown}>};
  [prop: string]: unknown;
};

/**
 * Adds the server address and the request body to the code samples in the API reference.
 *
 * The theme takes both from its request form, which this site hides because the server is
 * fictional. Without this wrapper, the samples would show the address of the docs site, and the
 * samples for POST requests would have no body.
 */
export default function CodeSnippetsWrapper(props: Props): ReactNode {
  const dispatch = useTypedDispatch();
  const server = useTypedSelector((state) => state.server.value);
  const firstServer = useTypedSelector((state) => state.server.options?.[0]);
  const example = props.requestBody?.content?.['application/json']?.example;

  useEffect(() => {
    if (!server && firstServer) {
      dispatch(setServer(JSON.stringify(firstServer)));
    }
  }, [dispatch, server, firstServer]);

  useEffect(() => {
    if (example !== undefined) {
      dispatch(setStringRawBody(JSON.stringify(example, null, 2)));
    }
  }, [dispatch, example]);

  return <CodeSnippets {...props} />;
}
