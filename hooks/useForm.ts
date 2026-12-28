import { useCallback, useRef, useSyncExternalStore } from "react";
import type { Form, FormSnapshot, FormValues } from "@brickbay/bricks-js-form-state";

/**
 * Subscribe a component to a @brickbay/bricks-js-form-state Form.
 * Returns the latest immutable snapshot (values, errors, touched, dirty,
 * submitting, submitted).
 */
export function useForm<V extends FormValues>(form: Form<V>): FormSnapshot<V> {
  const cache = useRef<FormSnapshot<V> | null>(null);
  const formRef = useRef(form);
  if (formRef.current !== form) {
    formRef.current = form;
    cache.current = null;
  }

  const subscribe = useCallback(
    (onStoreChange: () => void) =>
      form.subscribe((snapshot: FormSnapshot<V>) => {
        cache.current = snapshot;
        onStoreChange();
      }),
    [form],
  );
  const getSnapshot = useCallback(() => {
    if (cache.current === null) cache.current = form.get();
    return cache.current;
  }, [form]);
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
