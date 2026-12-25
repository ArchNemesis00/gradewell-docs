import {useEffect, type ReactNode} from 'react';
import CodeSnippets from '@theme-original/ApiExplorer/CodeSnippets';
import {setStringRawBody} from '@theme/ApiExplorer/Body/slice';
import {useTypedDispatch} from '@theme/ApiItem/hooks';

type Props = {
  requestBody?: {content?: Record<string, {example?: unknown}>};
  [prop: string]: unknown;
};

/**
 * Adds the request body to the code samples in the API reference.
 *
 * The theme takes the body from its request form, which this site hides because the server is
 * fictional. Without this wrapper, the samples for POST requests would have no body.
 */
export default function CodeSnippetsWrapper(props: Props): ReactNode {
  const dispatch = useTypedDispatch();
  const example = props.requestBody?.content?.['application/json']?.example;

  useEffect(() => {
    if (example !== undefined) {
      dispatch(setStringRawBody(JSON.stringify(example, null, 2)));
    }
  }, [dispatch, example]);

  return <CodeSnippets {...props} />;
}
