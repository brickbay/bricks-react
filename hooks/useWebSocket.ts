import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createWebSocket } from "@brickbay/bricks-js-websocket";
import type {
  CloseInfo,
  ReconnectingWebSocketOptions,
  ReconnectStatus,
  WebSocketLike,
} from "@brickbay/bricks-js-websocket";

export interface UseWebSocketOptions {
  create?: (url: string) => WebSocketLike;
  reconnect?: boolean;
  minDelayMs?: number;
  maxDelayMs?: number;
  factor?: number;
  jitter?: number;
  random?: () => number;
  maxRetries?: number | null;
  setTimeout?: ReconnectingWebSocketOptions["setTimeout"];
  clearTimeout?: ReconnectingWebSocketOptions["clearTimeout"];
  autoConnect?: boolean;
  onOpen?: () => void;
  onMessage?: (data: unknown) => void;
  onClose?: (info: CloseInfo) => void;
  onError?: (error: unknown) => void;
  onStatus?: (status: ReconnectStatus) => void;
}

export interface UseWebSocketResult {
  status: ReconnectStatus;
  connected: boolean;
  send: (data: string) => boolean;
  close: (code?: number, reason?: string) => void;
  connect: () => void;
}

export function useWebSocket(url: string, options: UseWebSocketOptions = {}): UseWebSocketResult {
  const {
    create,
    reconnect,
    minDelayMs,
    maxDelayMs,
    factor,
    jitter,
    random,
    maxRetries,
    setTimeout: setTimeoutFn,
    clearTimeout: clearTimeoutFn,
    autoConnect = true,
    onOpen,
    onMessage,
    onClose,
    onError,
    onStatus,
  } = options;

  // Function options are kept in refs so inline arrow functions in the
  // options object do not recreate (and reconnect) the socket on every render.
  const callbacks = useRef({ onOpen, onMessage, onClose, onError, onStatus });
  callbacks.current = { onOpen, onMessage, onClose, onError, onStatus };
  const fns = useRef({ create, random, setTimeout: setTimeoutFn, clearTimeout: clearTimeoutFn });
  fns.current = { create, random, setTimeout: setTimeoutFn, clearTimeout: clearTimeoutFn };
  const hasCreate = useRef(create !== undefined).current;
  const hasRandom = useRef(random !== undefined).current;
  const hasSetTimeout = useRef(setTimeoutFn !== undefined).current;
  const hasClearTimeout = useRef(clearTimeoutFn !== undefined).current;
  const [status, setStatus] = useState<ReconnectStatus>("idle");

  const socket = useMemo(
    () =>
      createWebSocket({
        url,
        ...(hasCreate ? { create: (target: string) => fns.current.create!(target) } : {}),
        ...(hasRandom ? { random: () => fns.current.random!() } : {}),
        ...(hasSetTimeout
          ? {
              setTimeout: (callback: () => void, ms: number) =>
                fns.current.setTimeout!(callback, ms),
            }
          : {}),
        ...(hasClearTimeout
          ? { clearTimeout: (handle: unknown) => fns.current.clearTimeout!(handle) }
          : {}),
        reconnect,
        minDelayMs,
        maxDelayMs,
        factor,
        jitter,
        maxRetries,
        onOpen: () => callbacks.current.onOpen?.(),
        onMessage: (data: unknown) => callbacks.current.onMessage?.(data),
        onClose: (info: CloseInfo) => callbacks.current.onClose?.(info),
        onError: (error: unknown) => callbacks.current.onError?.(error),
        onStatus: (next: ReconnectStatus) => {
          setStatus(next);
          callbacks.current.onStatus?.(next);
        },
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [url, reconnect, minDelayMs, maxDelayMs, factor, jitter, maxRetries, hasCreate, hasRandom, hasSetTimeout, hasClearTimeout],
  );

  useEffect(() => {
    setStatus(socket.status());
    if (!autoConnect) return;
    socket.connect();
    return () => socket.close();
  }, [socket, autoConnect]);

  const send = useCallback((data: string) => socket.send(data), [socket]);
  const close = useCallback(
    (code?: number, reason?: string) => socket.close(code, reason),
    [socket],
  );
  const connect = useCallback(() => socket.connect(), [socket]);

  return { status, connected: status === "open", send, close, connect };
}
