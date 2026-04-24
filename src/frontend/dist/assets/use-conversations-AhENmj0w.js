var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentQuery, _currentQueryInitialState, _currentResult, _currentResultState, _currentResultOptions, _currentThenable, _selectError, _selectFn, _selectResult, _lastQueryWithDefinedData, _staleTimeoutId, _refetchIntervalId, _currentRefetchInterval, _trackedProps, _QueryObserver_instances, executeFetch_fn, updateStaleTimeout_fn, computeRefetchInterval_fn, updateRefetchInterval_fn, updateTimers_fn, clearStaleTimeout_fn, clearRefetchInterval_fn, updateQuery_fn, notify_fn, _a, _client2, _currentResult2, _currentMutation, _mutateOptions, _MutationObserver_instances, updateResult_fn, notify_fn2, _b;
import { S as Subscribable, p as pendingThenable, e as resolveEnabled, s as shallowEqualObjects, f as resolveStaleTime, n as noop, g as environmentManager, i as isValidTimeout, t as timeUntilStale, h as timeoutManager, k as focusManager, l as fetchState, m as replaceData, o as notifyManager, q as hashKey, v as getDefaultState, r as reactExports, w as shouldThrowError, b as useQueryClient } from "./index-CIVTmZy0.js";
var QueryObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _QueryObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentQuery);
    __privateAdd(this, _currentQueryInitialState);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentResultState);
    __privateAdd(this, _currentResultOptions);
    __privateAdd(this, _currentThenable);
    __privateAdd(this, _selectError);
    __privateAdd(this, _selectFn);
    __privateAdd(this, _selectResult);
    // This property keeps track of the last query with defined data.
    // It will be used to pass the previous data and query to the placeholder function between renders.
    __privateAdd(this, _lastQueryWithDefinedData);
    __privateAdd(this, _staleTimeoutId);
    __privateAdd(this, _refetchIntervalId);
    __privateAdd(this, _currentRefetchInterval);
    __privateAdd(this, _trackedProps, /* @__PURE__ */ new Set());
    this.options = options;
    __privateSet(this, _client, client);
    __privateSet(this, _selectError, null);
    __privateSet(this, _currentThenable, pendingThenable());
    this.bindMethods();
    this.setOptions(options);
  }
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    if (this.listeners.size === 1) {
      __privateGet(this, _currentQuery).addObserver(this);
      if (shouldFetchOnMount(__privateGet(this, _currentQuery), this.options)) {
        __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
      } else {
        this.updateResult();
      }
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.destroy();
    }
  }
  shouldFetchOnReconnect() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnReconnect
    );
  }
  shouldFetchOnWindowFocus() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnWindowFocus
    );
  }
  destroy() {
    this.listeners = /* @__PURE__ */ new Set();
    __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
    __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
    __privateGet(this, _currentQuery).removeObserver(this);
  }
  setOptions(options) {
    const prevOptions = this.options;
    const prevQuery = __privateGet(this, _currentQuery);
    this.options = __privateGet(this, _client).defaultQueryOptions(options);
    if (this.options.enabled !== void 0 && typeof this.options.enabled !== "boolean" && typeof this.options.enabled !== "function" && typeof resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== "boolean") {
      throw new Error(
        "Expected enabled to be a boolean or a callback that returns a boolean"
      );
    }
    __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
    __privateGet(this, _currentQuery).setOptions(this.options);
    if (prevOptions._defaulted && !shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getQueryCache().notify({
        type: "observerOptionsUpdated",
        query: __privateGet(this, _currentQuery),
        observer: this
      });
    }
    const mounted = this.hasListeners();
    if (mounted && shouldFetchOptionally(
      __privateGet(this, _currentQuery),
      prevQuery,
      this.options,
      prevOptions
    )) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
    this.updateResult();
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || resolveStaleTime(this.options.staleTime, __privateGet(this, _currentQuery)) !== resolveStaleTime(prevOptions.staleTime, __privateGet(this, _currentQuery)))) {
      __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
    }
    const nextRefetchInterval = __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this);
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || nextRefetchInterval !== __privateGet(this, _currentRefetchInterval))) {
      __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, nextRefetchInterval);
    }
  }
  getOptimisticResult(options) {
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), options);
    const result = this.createResult(query, options);
    if (shouldAssignObserverCurrentProperties(this, result)) {
      __privateSet(this, _currentResult, result);
      __privateSet(this, _currentResultOptions, this.options);
      __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    }
    return result;
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  trackResult(result, onPropTracked) {
    return new Proxy(result, {
      get: (target, key) => {
        this.trackProp(key);
        onPropTracked == null ? void 0 : onPropTracked(key);
        if (key === "promise") {
          this.trackProp("data");
          if (!this.options.experimental_prefetchInRender && __privateGet(this, _currentThenable).status === "pending") {
            __privateGet(this, _currentThenable).reject(
              new Error(
                "experimental_prefetchInRender feature flag is not enabled"
              )
            );
          }
        }
        return Reflect.get(target, key);
      }
    });
  }
  trackProp(key) {
    __privateGet(this, _trackedProps).add(key);
  }
  getCurrentQuery() {
    return __privateGet(this, _currentQuery);
  }
  refetch({ ...options } = {}) {
    return this.fetch({
      ...options
    });
  }
  fetchOptimistic(options) {
    const defaultedOptions = __privateGet(this, _client).defaultQueryOptions(options);
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), defaultedOptions);
    return query.fetch().then(() => this.createResult(query, defaultedOptions));
  }
  fetch(fetchOptions) {
    return __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this, {
      ...fetchOptions,
      cancelRefetch: fetchOptions.cancelRefetch ?? true
    }).then(() => {
      this.updateResult();
      return __privateGet(this, _currentResult);
    });
  }
  createResult(query, options) {
    var _a2;
    const prevQuery = __privateGet(this, _currentQuery);
    const prevOptions = this.options;
    const prevResult = __privateGet(this, _currentResult);
    const prevResultState = __privateGet(this, _currentResultState);
    const prevResultOptions = __privateGet(this, _currentResultOptions);
    const queryChange = query !== prevQuery;
    const queryInitialState = queryChange ? query.state : __privateGet(this, _currentQueryInitialState);
    const { state } = query;
    let newState = { ...state };
    let isPlaceholderData = false;
    let data;
    if (options._optimisticResults) {
      const mounted = this.hasListeners();
      const fetchOnMount = !mounted && shouldFetchOnMount(query, options);
      const fetchOptionally = mounted && shouldFetchOptionally(query, prevQuery, options, prevOptions);
      if (fetchOnMount || fetchOptionally) {
        newState = {
          ...newState,
          ...fetchState(state.data, query.options)
        };
      }
      if (options._optimisticResults === "isRestoring") {
        newState.fetchStatus = "idle";
      }
    }
    let { error, errorUpdatedAt, status } = newState;
    data = newState.data;
    let skipSelect = false;
    if (options.placeholderData !== void 0 && data === void 0 && status === "pending") {
      let placeholderData;
      if ((prevResult == null ? void 0 : prevResult.isPlaceholderData) && options.placeholderData === (prevResultOptions == null ? void 0 : prevResultOptions.placeholderData)) {
        placeholderData = prevResult.data;
        skipSelect = true;
      } else {
        placeholderData = typeof options.placeholderData === "function" ? options.placeholderData(
          (_a2 = __privateGet(this, _lastQueryWithDefinedData)) == null ? void 0 : _a2.state.data,
          __privateGet(this, _lastQueryWithDefinedData)
        ) : options.placeholderData;
      }
      if (placeholderData !== void 0) {
        status = "success";
        data = replaceData(
          prevResult == null ? void 0 : prevResult.data,
          placeholderData,
          options
        );
        isPlaceholderData = true;
      }
    }
    if (options.select && data !== void 0 && !skipSelect) {
      if (prevResult && data === (prevResultState == null ? void 0 : prevResultState.data) && options.select === __privateGet(this, _selectFn)) {
        data = __privateGet(this, _selectResult);
      } else {
        try {
          __privateSet(this, _selectFn, options.select);
          data = options.select(data);
          data = replaceData(prevResult == null ? void 0 : prevResult.data, data, options);
          __privateSet(this, _selectResult, data);
          __privateSet(this, _selectError, null);
        } catch (selectError) {
          __privateSet(this, _selectError, selectError);
        }
      }
    }
    if (__privateGet(this, _selectError)) {
      error = __privateGet(this, _selectError);
      data = __privateGet(this, _selectResult);
      errorUpdatedAt = Date.now();
      status = "error";
    }
    const isFetching = newState.fetchStatus === "fetching";
    const isPending = status === "pending";
    const isError = status === "error";
    const isLoading = isPending && isFetching;
    const hasData = data !== void 0;
    const result = {
      status,
      fetchStatus: newState.fetchStatus,
      isPending,
      isSuccess: status === "success",
      isError,
      isInitialLoading: isLoading,
      isLoading,
      data,
      dataUpdatedAt: newState.dataUpdatedAt,
      error,
      errorUpdatedAt,
      failureCount: newState.fetchFailureCount,
      failureReason: newState.fetchFailureReason,
      errorUpdateCount: newState.errorUpdateCount,
      isFetched: query.isFetched(),
      isFetchedAfterMount: newState.dataUpdateCount > queryInitialState.dataUpdateCount || newState.errorUpdateCount > queryInitialState.errorUpdateCount,
      isFetching,
      isRefetching: isFetching && !isPending,
      isLoadingError: isError && !hasData,
      isPaused: newState.fetchStatus === "paused",
      isPlaceholderData,
      isRefetchError: isError && hasData,
      isStale: isStale(query, options),
      refetch: this.refetch,
      promise: __privateGet(this, _currentThenable),
      isEnabled: resolveEnabled(options.enabled, query) !== false
    };
    const nextResult = result;
    if (this.options.experimental_prefetchInRender) {
      const hasResultData = nextResult.data !== void 0;
      const isErrorWithoutData = nextResult.status === "error" && !hasResultData;
      const finalizeThenableIfPossible = (thenable) => {
        if (isErrorWithoutData) {
          thenable.reject(nextResult.error);
        } else if (hasResultData) {
          thenable.resolve(nextResult.data);
        }
      };
      const recreateThenable = () => {
        const pending = __privateSet(this, _currentThenable, nextResult.promise = pendingThenable());
        finalizeThenableIfPossible(pending);
      };
      const prevThenable = __privateGet(this, _currentThenable);
      switch (prevThenable.status) {
        case "pending":
          if (query.queryHash === prevQuery.queryHash) {
            finalizeThenableIfPossible(prevThenable);
          }
          break;
        case "fulfilled":
          if (isErrorWithoutData || nextResult.data !== prevThenable.value) {
            recreateThenable();
          }
          break;
        case "rejected":
          if (!isErrorWithoutData || nextResult.error !== prevThenable.reason) {
            recreateThenable();
          }
          break;
      }
    }
    return nextResult;
  }
  updateResult() {
    const prevResult = __privateGet(this, _currentResult);
    const nextResult = this.createResult(__privateGet(this, _currentQuery), this.options);
    __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    __privateSet(this, _currentResultOptions, this.options);
    if (__privateGet(this, _currentResultState).data !== void 0) {
      __privateSet(this, _lastQueryWithDefinedData, __privateGet(this, _currentQuery));
    }
    if (shallowEqualObjects(nextResult, prevResult)) {
      return;
    }
    __privateSet(this, _currentResult, nextResult);
    const shouldNotifyListeners = () => {
      if (!prevResult) {
        return true;
      }
      const { notifyOnChangeProps } = this.options;
      const notifyOnChangePropsValue = typeof notifyOnChangeProps === "function" ? notifyOnChangeProps() : notifyOnChangeProps;
      if (notifyOnChangePropsValue === "all" || !notifyOnChangePropsValue && !__privateGet(this, _trackedProps).size) {
        return true;
      }
      const includedProps = new Set(
        notifyOnChangePropsValue ?? __privateGet(this, _trackedProps)
      );
      if (this.options.throwOnError) {
        includedProps.add("error");
      }
      return Object.keys(__privateGet(this, _currentResult)).some((key) => {
        const typedKey = key;
        const changed = __privateGet(this, _currentResult)[typedKey] !== prevResult[typedKey];
        return changed && includedProps.has(typedKey);
      });
    };
    __privateMethod(this, _QueryObserver_instances, notify_fn).call(this, { listeners: shouldNotifyListeners() });
  }
  onQueryUpdate() {
    this.updateResult();
    if (this.hasListeners()) {
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
}, _client = new WeakMap(), _currentQuery = new WeakMap(), _currentQueryInitialState = new WeakMap(), _currentResult = new WeakMap(), _currentResultState = new WeakMap(), _currentResultOptions = new WeakMap(), _currentThenable = new WeakMap(), _selectError = new WeakMap(), _selectFn = new WeakMap(), _selectResult = new WeakMap(), _lastQueryWithDefinedData = new WeakMap(), _staleTimeoutId = new WeakMap(), _refetchIntervalId = new WeakMap(), _currentRefetchInterval = new WeakMap(), _trackedProps = new WeakMap(), _QueryObserver_instances = new WeakSet(), executeFetch_fn = function(fetchOptions) {
  __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
  let promise = __privateGet(this, _currentQuery).fetch(
    this.options,
    fetchOptions
  );
  if (!(fetchOptions == null ? void 0 : fetchOptions.throwOnError)) {
    promise = promise.catch(noop);
  }
  return promise;
}, updateStaleTimeout_fn = function() {
  __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
  const staleTime = resolveStaleTime(
    this.options.staleTime,
    __privateGet(this, _currentQuery)
  );
  if (environmentManager.isServer() || __privateGet(this, _currentResult).isStale || !isValidTimeout(staleTime)) {
    return;
  }
  const time = timeUntilStale(__privateGet(this, _currentResult).dataUpdatedAt, staleTime);
  const timeout = time + 1;
  __privateSet(this, _staleTimeoutId, timeoutManager.setTimeout(() => {
    if (!__privateGet(this, _currentResult).isStale) {
      this.updateResult();
    }
  }, timeout));
}, computeRefetchInterval_fn = function() {
  return (typeof this.options.refetchInterval === "function" ? this.options.refetchInterval(__privateGet(this, _currentQuery)) : this.options.refetchInterval) ?? false;
}, updateRefetchInterval_fn = function(nextInterval) {
  __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
  __privateSet(this, _currentRefetchInterval, nextInterval);
  if (environmentManager.isServer() || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) === false || !isValidTimeout(__privateGet(this, _currentRefetchInterval)) || __privateGet(this, _currentRefetchInterval) === 0) {
    return;
  }
  __privateSet(this, _refetchIntervalId, timeoutManager.setInterval(() => {
    if (this.options.refetchIntervalInBackground || focusManager.isFocused()) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
  }, __privateGet(this, _currentRefetchInterval)));
}, updateTimers_fn = function() {
  __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
  __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this));
}, clearStaleTimeout_fn = function() {
  if (__privateGet(this, _staleTimeoutId)) {
    timeoutManager.clearTimeout(__privateGet(this, _staleTimeoutId));
    __privateSet(this, _staleTimeoutId, void 0);
  }
}, clearRefetchInterval_fn = function() {
  if (__privateGet(this, _refetchIntervalId)) {
    timeoutManager.clearInterval(__privateGet(this, _refetchIntervalId));
    __privateSet(this, _refetchIntervalId, void 0);
  }
}, updateQuery_fn = function() {
  const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), this.options);
  if (query === __privateGet(this, _currentQuery)) {
    return;
  }
  const prevQuery = __privateGet(this, _currentQuery);
  __privateSet(this, _currentQuery, query);
  __privateSet(this, _currentQueryInitialState, query.state);
  if (this.hasListeners()) {
    prevQuery == null ? void 0 : prevQuery.removeObserver(this);
    query.addObserver(this);
  }
}, notify_fn = function(notifyOptions) {
  notifyManager.batch(() => {
    if (notifyOptions.listeners) {
      this.listeners.forEach((listener) => {
        listener(__privateGet(this, _currentResult));
      });
    }
    __privateGet(this, _client).getQueryCache().notify({
      query: __privateGet(this, _currentQuery),
      type: "observerResultsUpdated"
    });
  });
}, _a);
function shouldLoadOnMount(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.state.data === void 0 && !(query.state.status === "error" && options.retryOnMount === false);
}
function shouldFetchOnMount(query, options) {
  return shouldLoadOnMount(query, options) || query.state.data !== void 0 && shouldFetchOn(query, options, options.refetchOnMount);
}
function shouldFetchOn(query, options, field) {
  if (resolveEnabled(options.enabled, query) !== false && resolveStaleTime(options.staleTime, query) !== "static") {
    const value = typeof field === "function" ? field(query) : field;
    return value === "always" || value !== false && isStale(query, options);
  }
  return false;
}
function shouldFetchOptionally(query, prevQuery, options, prevOptions) {
  return (query !== prevQuery || resolveEnabled(prevOptions.enabled, query) === false) && (!options.suspense || query.state.status !== "error") && isStale(query, options);
}
function isStale(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.isStaleByTime(resolveStaleTime(options.staleTime, query));
}
function shouldAssignObserverCurrentProperties(observer, optimisticResult) {
  if (!shallowEqualObjects(observer.getCurrentResult(), optimisticResult)) {
    return true;
  }
  return false;
}
var MutationObserver = (_b = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _MutationObserver_instances);
    __privateAdd(this, _client2);
    __privateAdd(this, _currentResult2);
    __privateAdd(this, _currentMutation);
    __privateAdd(this, _mutateOptions);
    __privateSet(this, _client2, client);
    this.setOptions(options);
    this.bindMethods();
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this);
    this.reset = this.reset.bind(this);
  }
  setOptions(options) {
    var _a2;
    const prevOptions = this.options;
    this.options = __privateGet(this, _client2).defaultMutationOptions(options);
    if (!shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client2).getMutationCache().notify({
        type: "observerOptionsUpdated",
        mutation: __privateGet(this, _currentMutation),
        observer: this
      });
    }
    if ((prevOptions == null ? void 0 : prevOptions.mutationKey) && this.options.mutationKey && hashKey(prevOptions.mutationKey) !== hashKey(this.options.mutationKey)) {
      this.reset();
    } else if (((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state.status) === "pending") {
      __privateGet(this, _currentMutation).setOptions(this.options);
    }
  }
  onUnsubscribe() {
    var _a2;
    if (!this.hasListeners()) {
      (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    }
  }
  onMutationUpdate(action) {
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn2).call(this, action);
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult2);
  }
  reset() {
    var _a2;
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, void 0);
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn2).call(this);
  }
  mutate(variables, options) {
    var _a2;
    __privateSet(this, _mutateOptions, options);
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, __privateGet(this, _client2).getMutationCache().build(__privateGet(this, _client2), this.options));
    __privateGet(this, _currentMutation).addObserver(this);
    return __privateGet(this, _currentMutation).execute(variables);
  }
}, _client2 = new WeakMap(), _currentResult2 = new WeakMap(), _currentMutation = new WeakMap(), _mutateOptions = new WeakMap(), _MutationObserver_instances = new WeakSet(), updateResult_fn = function() {
  var _a2;
  const state = ((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state) ?? getDefaultState();
  __privateSet(this, _currentResult2, {
    ...state,
    isPending: state.status === "pending",
    isSuccess: state.status === "success",
    isError: state.status === "error",
    isIdle: state.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, notify_fn2 = function(action) {
  notifyManager.batch(() => {
    var _a2, _b2, _c, _d, _e, _f, _g, _h;
    if (__privateGet(this, _mutateOptions) && this.hasListeners()) {
      const variables = __privateGet(this, _currentResult2).variables;
      const onMutateResult = __privateGet(this, _currentResult2).context;
      const context = {
        client: __privateGet(this, _client2),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((action == null ? void 0 : action.type) === "success") {
        try {
          (_b2 = (_a2 = __privateGet(this, _mutateOptions)).onSuccess) == null ? void 0 : _b2.call(
            _a2,
            action.data,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_d = (_c = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _d.call(
            _c,
            action.data,
            null,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      } else if ((action == null ? void 0 : action.type) === "error") {
        try {
          (_f = (_e = __privateGet(this, _mutateOptions)).onError) == null ? void 0 : _f.call(
            _e,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_h = (_g = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _h.call(
            _g,
            void 0,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      }
    }
    this.listeners.forEach((listener) => {
      listener(__privateGet(this, _currentResult2));
    });
  });
}, _b);
var IsRestoringContext = reactExports.createContext(false);
var useIsRestoring = () => reactExports.useContext(IsRestoringContext);
IsRestoringContext.Provider;
function createValue() {
  let isReset = false;
  return {
    clearReset: () => {
      isReset = false;
    },
    reset: () => {
      isReset = true;
    },
    isReset: () => {
      return isReset;
    }
  };
}
var QueryErrorResetBoundaryContext = reactExports.createContext(createValue());
var useQueryErrorResetBoundary = () => reactExports.useContext(QueryErrorResetBoundaryContext);
var ensurePreventErrorBoundaryRetry = (options, errorResetBoundary, query) => {
  const throwOnError = (query == null ? void 0 : query.state.error) && typeof options.throwOnError === "function" ? shouldThrowError(options.throwOnError, [query.state.error, query]) : options.throwOnError;
  if (options.suspense || options.experimental_prefetchInRender || throwOnError) {
    if (!errorResetBoundary.isReset()) {
      options.retryOnMount = false;
    }
  }
};
var useClearResetErrorBoundary = (errorResetBoundary) => {
  reactExports.useEffect(() => {
    errorResetBoundary.clearReset();
  }, [errorResetBoundary]);
};
var getHasError = ({
  result,
  errorResetBoundary,
  throwOnError,
  query,
  suspense
}) => {
  return result.isError && !errorResetBoundary.isReset() && !result.isFetching && query && (suspense && result.data === void 0 || shouldThrowError(throwOnError, [result.error, query]));
};
var ensureSuspenseTimers = (defaultedOptions) => {
  if (defaultedOptions.suspense) {
    const MIN_SUSPENSE_TIME_MS = 1e3;
    const clamp = (value) => value === "static" ? value : Math.max(value ?? MIN_SUSPENSE_TIME_MS, MIN_SUSPENSE_TIME_MS);
    const originalStaleTime = defaultedOptions.staleTime;
    defaultedOptions.staleTime = typeof originalStaleTime === "function" ? (...args) => clamp(originalStaleTime(...args)) : clamp(originalStaleTime);
    if (typeof defaultedOptions.gcTime === "number") {
      defaultedOptions.gcTime = Math.max(
        defaultedOptions.gcTime,
        MIN_SUSPENSE_TIME_MS
      );
    }
  }
};
var willFetch = (result, isRestoring) => result.isLoading && result.isFetching && !isRestoring;
var shouldSuspend = (defaultedOptions, result) => (defaultedOptions == null ? void 0 : defaultedOptions.suspense) && result.isPending;
var fetchOptimistic = (defaultedOptions, observer, errorResetBoundary) => observer.fetchOptimistic(defaultedOptions).catch(() => {
  errorResetBoundary.clearReset();
});
function useBaseQuery(options, Observer, queryClient) {
  var _a2, _b2, _c, _d;
  const isRestoring = useIsRestoring();
  const errorResetBoundary = useQueryErrorResetBoundary();
  const client = useQueryClient();
  const defaultedOptions = client.defaultQueryOptions(options);
  (_b2 = (_a2 = client.getDefaultOptions().queries) == null ? void 0 : _a2._experimental_beforeQuery) == null ? void 0 : _b2.call(
    _a2,
    defaultedOptions
  );
  const query = client.getQueryCache().get(defaultedOptions.queryHash);
  defaultedOptions._optimisticResults = isRestoring ? "isRestoring" : "optimistic";
  ensureSuspenseTimers(defaultedOptions);
  ensurePreventErrorBoundaryRetry(defaultedOptions, errorResetBoundary, query);
  useClearResetErrorBoundary(errorResetBoundary);
  const isNewCacheEntry = !client.getQueryCache().get(defaultedOptions.queryHash);
  const [observer] = reactExports.useState(
    () => new Observer(
      client,
      defaultedOptions
    )
  );
  const result = observer.getOptimisticResult(defaultedOptions);
  const shouldSubscribe = !isRestoring && options.subscribed !== false;
  reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => {
        const unsubscribe = shouldSubscribe ? observer.subscribe(notifyManager.batchCalls(onStoreChange)) : noop;
        observer.updateResult();
        return unsubscribe;
      },
      [observer, shouldSubscribe]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  reactExports.useEffect(() => {
    observer.setOptions(defaultedOptions);
  }, [defaultedOptions, observer]);
  if (shouldSuspend(defaultedOptions, result)) {
    throw fetchOptimistic(defaultedOptions, observer, errorResetBoundary);
  }
  if (getHasError({
    result,
    errorResetBoundary,
    throwOnError: defaultedOptions.throwOnError,
    query,
    suspense: defaultedOptions.suspense
  })) {
    throw result.error;
  }
  (_d = (_c = client.getDefaultOptions().queries) == null ? void 0 : _c._experimental_afterQuery) == null ? void 0 : _d.call(
    _c,
    defaultedOptions,
    result
  );
  if (defaultedOptions.experimental_prefetchInRender && !environmentManager.isServer() && willFetch(result, isRestoring)) {
    const promise = isNewCacheEntry ? (
      // Fetch immediately on render in order to ensure `.promise` is resolved even if the component is unmounted
      fetchOptimistic(defaultedOptions, observer, errorResetBoundary)
    ) : (
      // subscribe to the "cache promise" so that we can finalize the currentThenable once data comes in
      query == null ? void 0 : query.promise
    );
    promise == null ? void 0 : promise.catch(noop).finally(() => {
      observer.updateResult();
    });
  }
  return !defaultedOptions.notifyOnChangeProps ? observer.trackResult(result) : result;
}
function useQuery(options, queryClient) {
  return useBaseQuery(options, QueryObserver);
}
function useMutation(options, queryClient) {
  const client = useQueryClient();
  const [observer] = reactExports.useState(
    () => new MutationObserver(
      client,
      options
    )
  );
  reactExports.useEffect(() => {
    observer.setOptions(options);
  }, [observer, options]);
  const result = reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => observer.subscribe(notifyManager.batchCalls(onStoreChange)),
      [observer]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  const mutate = reactExports.useCallback(
    (variables, mutateOptions) => {
      observer.mutate(variables, mutateOptions).catch(noop);
    },
    [observer]
  );
  if (result.error && shouldThrowError(observer.options.throwOnError, [result.error])) {
    throw result.error;
  }
  return { ...result, mutate, mutateAsync: result.mutate };
}
const sampleVideos = [
  {
    id: BigInt(1),
    likeCount: BigInt(14e5),
    thumbnailUrl: "https://picsum.photos/seed/stv1/400/700",
    creatorName: "Sarah J. Vibes",
    shareCount: BigInt(109e3),
    caption: "Vibe Check 💜 #dailyvlog #vibes #streameo",
    commentCount: BigInt(25600),
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    audioMeta: {
      soundName: "Midnight Drive",
      artistName: "Kai Nakamura",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      spotifyUrl: "https://open.spotify.com/track/4iV5W9uYEdYUVa79Axb7Rh"
    }
  },
  {
    id: BigInt(2),
    likeCount: BigInt(54e4),
    thumbnailUrl: "https://picsum.photos/seed/stv2/400/700",
    creatorName: "Liam Chen",
    shareCount: BigInt(28800),
    caption: "Morning vibes — pure energy 🔥 #Streameo",
    commentCount: BigInt(10400),
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    audioMeta: {
      soundName: "Golden Hour",
      artistName: "Luna West",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    }
  },
  {
    id: BigInt(3),
    likeCount: BigInt(289e3),
    thumbnailUrl: "https://picsum.photos/seed/stv3/400/700",
    creatorName: "Alex Rivera",
    shareCount: BigInt(9700),
    caption: "Streets never sleep 🏙️ #urban #streetlife",
    commentCount: BigInt(5600),
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    audioMeta: {
      soundName: "City Nights",
      artistName: "Blaze K",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
      spotifyUrl: "https://open.spotify.com/track/7ouMYWpwJ422jRcDASZB7P"
    }
  },
  {
    id: BigInt(4),
    likeCount: BigInt(178e3),
    thumbnailUrl: "https://picsum.photos/seed/stv4/400/700",
    creatorName: "Chloe B.",
    shareCount: BigInt(7200),
    caption: "Cook with me tonight! 🍜 #food #cooking #viral",
    commentCount: BigInt(3400),
    videoUrl: "https://www.w3schools.com/html/movie.mp4"
  },
  {
    id: BigInt(5),
    likeCount: BigInt(92e3),
    thumbnailUrl: "https://picsum.photos/seed/stv5/400/700",
    creatorName: "Jordan Blaze",
    shareCount: BigInt(4100),
    caption: "Dance challenge — try this! 🕺 #dance #challenge #fyp",
    commentCount: BigInt(2100),
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    audioMeta: {
      soundName: "Dance Fever",
      artistName: "Neon Pulse",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
      spotifyUrl: "https://open.spotify.com/track/2takcwOaAZWiXM"
    }
  }
];
const now = BigInt(Date.now()) * BigInt(1e6);
const sampleMessages = {
  "conv-1": [
    {
      id: "msg-1",
      conversationId: "conv-1",
      senderPrincipal: "other-1",
      text: "Hey! That vlog was 🔥! How's the café? 😀",
      createdAt: now - BigInt(36e11),
      isRead: true
    },
    {
      id: "msg-2",
      conversationId: "conv-1",
      senderPrincipal: "me",
      text: "Haha thanks! It's lovely. Super busy though!",
      createdAt: now - BigInt(35e11),
      isRead: true
    },
    {
      id: "msg-3",
      conversationId: "conv-1",
      senderPrincipal: "other-1",
      text: "Collab sometime? I've got a new track dropping",
      createdAt: now - BigInt(6e11),
      isRead: false
    }
  ],
  "conv-2": [
    {
      id: "msg-4",
      conversationId: "conv-2",
      senderPrincipal: "other-2",
      text: "Hey!",
      createdAt: now - BigInt(864e11),
      isRead: true
    },
    {
      id: "msg-5",
      conversationId: "conv-2",
      senderPrincipal: "other-2",
      text: "What?",
      createdAt: now - BigInt(3e12),
      isRead: false
    }
  ],
  "conv-3": [
    {
      id: "msg-6",
      conversationId: "conv-3",
      senderPrincipal: "other-3",
      text: "What to do about it!",
      createdAt: now - BigInt(72e11),
      isRead: false
    }
  ],
  "conv-4": [
    {
      id: "msg-7",
      conversationId: "conv-4",
      senderPrincipal: "other-4",
      text: "Haha, any new clients?",
      createdAt: now - BigInt(432e11),
      isRead: false
    }
  ]
};
const sampleConversations = [
  {
    id: "conv-1",
    participantPrincipals: ["me", "other-1"],
    participantNames: ["Me", "Sarah Jones"],
    participantAvatars: [
      "https://picsum.photos/seed/av1/60/60",
      "https://picsum.photos/seed/av2/60/60"
    ],
    lastMessage: sampleMessages["conv-1"][2],
    unreadCount: BigInt(1),
    updatedAt: now - BigInt(6e11)
  },
  {
    id: "conv-2",
    participantPrincipals: ["me", "other-2"],
    participantNames: ["Me", "Liam Chen"],
    participantAvatars: [
      "https://picsum.photos/seed/av1/60/60",
      "https://picsum.photos/seed/av3/60/60"
    ],
    lastMessage: sampleMessages["conv-2"][1],
    unreadCount: BigInt(1),
    updatedAt: now - BigInt(3e12)
  },
  {
    id: "conv-3",
    participantPrincipals: ["me", "other-3"],
    participantNames: ["Me", "Alex R."],
    participantAvatars: [
      "https://picsum.photos/seed/av1/60/60",
      "https://picsum.photos/seed/av4/60/60"
    ],
    lastMessage: sampleMessages["conv-3"][0],
    unreadCount: BigInt(3),
    updatedAt: now - BigInt(72e11)
  },
  {
    id: "conv-4",
    participantPrincipals: ["me", "other-4"],
    participantNames: ["Me", "Liam Jones"],
    participantAvatars: [
      "https://picsum.photos/seed/av1/60/60",
      "https://picsum.photos/seed/av5/60/60"
    ],
    lastMessage: sampleMessages["conv-4"][0],
    unreadCount: BigInt(2),
    updatedAt: now - BigInt(432e11)
  }
];
const sampleSounds = [
  {
    id: "sound-1",
    name: "Midnight Drive",
    artistName: "Kai Nakamura",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    spotifyUrl: "https://open.spotify.com/track/4iV5W9uYEdYUVa79Axb7Rh",
    usageCount: BigInt(3200),
    createdAt: now - BigInt(6048e11)
  },
  {
    id: "sound-2",
    name: "Golden Hour",
    artistName: "Luna West",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    usageCount: BigInt(1800),
    createdAt: now - BigInt(12096e11)
  }
];
const sampleGroups = [
  {
    id: "group-1",
    name: "Creators United",
    description: "A community for video creators to share tips, tricks, and collab opportunities.",
    coverUrl: "https://picsum.photos/seed/grp1/800/300",
    avatarUrl: "https://picsum.photos/seed/grpav1/100/100",
    memberCount: BigInt(12400),
    category: "Creator",
    privacy: "public",
    createdAt: now - BigInt(30 * 864e11),
    isMember: true,
    posts: [
      {
        id: "gp-1",
        authorId: "user-1",
        authorName: "Sarah Jones",
        authorAvatar: "https://picsum.photos/seed/av2/60/60",
        content: "Just hit 100K followers! Thanks everyone for the support 🎉",
        likeCount: BigInt(342),
        commentCount: BigInt(87),
        shareCount: BigInt(12),
        createdAt: now - BigInt(36e11)
      },
      {
        id: "gp-2",
        authorId: "user-2",
        authorName: "Liam Chen",
        authorAvatar: "https://picsum.photos/seed/av3/60/60",
        content: "New tutorial drop: how I edit my reels in under 30 mins 🎬",
        imageUrl: "https://picsum.photos/seed/post1/400/300",
        likeCount: BigInt(215),
        commentCount: BigInt(43),
        shareCount: BigInt(9),
        createdAt: now - BigInt(72e11)
      }
    ]
  },
  {
    id: "group-2",
    name: "Street Photography",
    description: "Share your street photography and urban captures with the community.",
    coverUrl: "https://picsum.photos/seed/grp2/800/300",
    avatarUrl: "https://picsum.photos/seed/grpav2/100/100",
    memberCount: BigInt(8700),
    category: "Photography",
    privacy: "public",
    createdAt: now - BigInt(60 * 864e11),
    isMember: false
  },
  {
    id: "group-3",
    name: "Foodies & Recipes",
    description: "Cook together, share recipes, and discover new cuisines from around the world.",
    coverUrl: "https://picsum.photos/seed/grp3/800/300",
    avatarUrl: "https://picsum.photos/seed/grpav3/100/100",
    memberCount: BigInt(5300),
    category: "Food",
    privacy: "public",
    createdAt: now - BigInt(90 * 864e11),
    isMember: true
  }
];
const samplePages = [
  {
    id: "page-1",
    name: "Streameo Originals",
    description: "Exclusive original content from top creators on Streameo.",
    coverUrl: "https://picsum.photos/seed/pg1/800/300",
    avatarUrl: "https://picsum.photos/seed/pgav1/100/100",
    followerCount: BigInt(28e4),
    category: "Entertainment",
    createdAt: now - BigInt(30 * 864e11),
    isFollowing: true,
    posts: [
      {
        id: "pp-1",
        authorId: "page-1",
        authorName: "Streameo Originals",
        authorAvatar: "https://picsum.photos/seed/pgav1/100/100",
        content: "New series drops this Friday 🎬 Who's excited?",
        imageUrl: "https://picsum.photos/seed/pagepost1/400/300",
        likeCount: BigInt(4200),
        commentCount: BigInt(310),
        shareCount: BigInt(850),
        createdAt: now - BigInt(36e11)
      }
    ]
  },
  {
    id: "page-2",
    name: "Dance & Beats",
    description: "Your home for viral dances, choreo tutorials, and beat drops.",
    coverUrl: "https://picsum.photos/seed/pg2/800/300",
    avatarUrl: "https://picsum.photos/seed/pgav2/100/100",
    followerCount: BigInt(142e3),
    category: "Dance",
    createdAt: now - BigInt(60 * 864e11),
    isFollowing: false
  },
  {
    id: "page-3",
    name: "Travel & Explore",
    description: "Breathtaking destinations, travel hacks, and global adventures.",
    coverUrl: "https://picsum.photos/seed/pg3/800/300",
    avatarUrl: "https://picsum.photos/seed/pgav3/100/100",
    followerCount: BigInt(98e3),
    category: "Travel",
    createdAt: now - BigInt(45 * 864e11),
    isFollowing: true
  }
];
const sampleProfiles = [
  {
    id: "user-me",
    principal: "me",
    username: "sarahj_vibes",
    displayName: "Sarah J. Vibes",
    bio: "Content creator | Lifestyle & travel ✈️ DMs open for collabs 💜",
    avatarUrl: "https://picsum.photos/seed/av2/200/200",
    coverUrl: "https://picsum.photos/seed/profilecover/800/300",
    followerCount: BigInt(284e3),
    followingCount: BigInt(512),
    videoCount: BigInt(87),
    likeCount: BigInt(34e5),
    email: "sarah@example.com",
    isVerified: true,
    createdAt: now - BigInt(180 * 864e11)
  }
];
let msgIdCounter = 100;
const mockBackend = {
  addVideo: async (creatorName, caption, videoUrl, thumbnailUrl) => ({
    id: BigInt(99),
    likeCount: BigInt(0),
    thumbnailUrl,
    creatorName,
    shareCount: BigInt(0),
    caption,
    commentCount: BigInt(0),
    videoUrl
  }),
  getVideo: async (videoId) => sampleVideos.find((v) => v.id === videoId) ?? null,
  getVideoFeed: async (_cursor, _limit) => ({
    hasMore: false,
    videos: sampleVideos,
    nextCursor: []
  }),
  toggleLike: async (videoId) => ({
    isLiked: true,
    likeCount: BigInt(1400001),
    videoId
  }),
  sendMessage: async (conversationId, text, media) => {
    const msg = {
      id: `msg-${++msgIdCounter}`,
      conversationId,
      senderPrincipal: "me",
      text,
      media,
      createdAt: BigInt(Date.now()) * BigInt(1e6),
      isRead: true
    };
    if (!sampleMessages[conversationId]) sampleMessages[conversationId] = [];
    sampleMessages[conversationId].push(msg);
    const conv = sampleConversations.find((c) => c.id === conversationId);
    if (conv) {
      conv.lastMessage = msg;
      conv.updatedAt = msg.createdAt;
    }
    return msg;
  },
  getMessages: async (conversationId, _cursor, _limit) => {
    const messages = sampleMessages[conversationId] ?? [];
    return { messages, hasMore: false };
  },
  getConversations: async (_cursor, _limit) => ({
    conversations: [...sampleConversations].sort((a, b) => Number(b.updatedAt - a.updatedAt)),
    hasMore: false
  }),
  markConversationRead: async (conversationId) => {
    const conv = sampleConversations.find((c) => c.id === conversationId);
    if (conv) conv.unreadCount = BigInt(0);
    (sampleMessages[conversationId] ?? []).forEach((m) => {
      m.isRead = true;
    });
  },
  getUnreadCount: async () => sampleConversations.reduce((sum, c) => sum + c.unreadCount, BigInt(0)),
  addSound: async (name, artistName, audioUrl, spotifyUrl) => {
    const sound = {
      id: `sound-${sampleSounds.length + 1}`,
      name,
      artistName,
      audioUrl,
      spotifyUrl,
      usageCount: BigInt(0),
      createdAt: BigInt(Date.now()) * BigInt(1e6)
    };
    sampleSounds.push(sound);
    return sound;
  },
  addVideoWithAudio: async (creatorName, caption, videoUrl, thumbnailUrl) => ({
    id: BigInt(Date.now()),
    likeCount: BigInt(0),
    thumbnailUrl,
    creatorName,
    shareCount: BigInt(0),
    caption,
    commentCount: BigInt(0),
    videoUrl
  }),
  getSocialPost: async (postId) => {
    var _a2, _b2;
    for (const group of sampleGroups) {
      const found = (_a2 = group.posts) == null ? void 0 : _a2.find((p) => p.id === postId);
      if (found) return found;
    }
    for (const page of samplePages) {
      const found = (_b2 = page.posts) == null ? void 0 : _b2.find((p) => p.id === postId);
      if (found) return found;
    }
    return null;
  },
  getGroups: async () => sampleGroups,
  getPages: async () => samplePages,
  getUserProfile: async (userId) => sampleProfiles.find((u) => u.id === userId || u.principal === userId) ?? null
};
const POLL_INTERVAL_MS = 8e3;
function useConversations() {
  var _a2;
  const result = useQuery({
    queryKey: ["conversations"],
    queryFn: () => mockBackend.getConversations(null, BigInt(30)),
    refetchInterval: POLL_INTERVAL_MS,
    refetchIntervalInBackground: false,
    staleTime: 0
  });
  const conversations = ((_a2 = result.data) == null ? void 0 : _a2.conversations) ?? [];
  const totalUnread = conversations.reduce(
    (sum, c) => sum + Number(c.unreadCount),
    0
  );
  return { ...result, conversations, totalUnread };
}
function useConversationName(conversationId) {
  const { conversations } = useConversations();
  const conv = conversations.find((c) => c.id === conversationId);
  if (!conv) return conversationId;
  return conv.participantNames.find((n) => n !== "Me") ?? conv.participantNames[0] ?? conversationId;
}
function useMarkConversationRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (conversationId) => mockBackend.markConversationRead(conversationId),
    onSuccess: (_data, conversationId) => {
      queryClient.setQueryData(["conversations"], (old) => {
        if (!old) return old;
        return {
          ...old,
          conversations: old.conversations.map(
            (c) => c.id === conversationId ? { ...c, unreadCount: BigInt(0) } : c
          )
        };
      });
    }
  });
}
export {
  useQuery as a,
  useMutation as b,
  useConversationName as c,
  useMarkConversationRead as d,
  samplePages as e,
  sampleProfiles as f,
  mockBackend as m,
  sampleGroups as s,
  useConversations as u
};
