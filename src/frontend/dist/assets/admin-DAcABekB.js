var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentResult, _currentMutation, _mutateOptions, _MutationObserver_instances, updateResult_fn, notify_fn, _a;
import { S as Subscribable, s as shallowEqualObjects, h as hashKey, g as getDefaultState, n as notifyManager, e as useQueryClient, r as reactExports, f as noop, i as shouldThrowError, c as createLucideIcon, j as jsxRuntimeExports, k as Shield, a as cn, u as useActor, l as useAuthStore, U as UserRole, m as roleLabel, o as departmentLabel, L as LoaderCircle, p as formatRelativeTime, q as LogType, d as useQuery, D as Department, t as hashPassword, b as createActor } from "./index-C4gxevNM.js";
import { A as Activity } from "./activity-CGw9g8kX.js";
var MutationObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _MutationObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentMutation);
    __privateAdd(this, _mutateOptions);
    __privateSet(this, _client, client);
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
    this.options = __privateGet(this, _client).defaultMutationOptions(options);
    if (!shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getMutationCache().notify({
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
    __privateMethod(this, _MutationObserver_instances, notify_fn).call(this, action);
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  reset() {
    var _a2;
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, void 0);
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn).call(this);
  }
  mutate(variables, options) {
    var _a2;
    __privateSet(this, _mutateOptions, options);
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, __privateGet(this, _client).getMutationCache().build(__privateGet(this, _client), this.options));
    __privateGet(this, _currentMutation).addObserver(this);
    return __privateGet(this, _currentMutation).execute(variables);
  }
}, _client = new WeakMap(), _currentResult = new WeakMap(), _currentMutation = new WeakMap(), _mutateOptions = new WeakMap(), _MutationObserver_instances = new WeakSet(), updateResult_fn = function() {
  var _a2;
  const state = ((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state) ?? getDefaultState();
  __privateSet(this, _currentResult, {
    ...state,
    isPending: state.status === "pending",
    isSuccess: state.status === "success",
    isError: state.status === "error",
    isIdle: state.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, notify_fn = function(action) {
  notifyManager.batch(() => {
    var _a2, _b, _c, _d, _e, _f, _g, _h;
    if (__privateGet(this, _mutateOptions) && this.hasListeners()) {
      const variables = __privateGet(this, _currentResult).variables;
      const onMutateResult = __privateGet(this, _currentResult).context;
      const context = {
        client: __privateGet(this, _client),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((action == null ? void 0 : action.type) === "success") {
        try {
          (_b = (_a2 = __privateGet(this, _mutateOptions)).onSuccess) == null ? void 0 : _b.call(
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
      listener(__privateGet(this, _currentResult));
    });
  });
}, _a);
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
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "9", cy: "12", r: "3", key: "u3jwor" }],
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
];
const ToggleLeft = createLucideIcon("toggle-left", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
const DEPARTMENTS = Object.values(Department);
const ROLES = Object.values(UserRole);
const inputCls = "w-full bg-background border border-input rounded px-3 py-2 text-sm font-mono text-foreground focus:outline-none focus:border-primary";
const selectCls = "w-full bg-background border border-input rounded px-3 py-2 text-sm font-mono text-foreground focus:outline-none focus:border-primary";
function useUsers() {
  const { actor, isFetching } = useActor(createActor);
  const sessionId = useAuthStore((s) => s.sessionId);
  return useQuery({
    queryKey: ["admin-users", sessionId],
    queryFn: async () => {
      if (!actor || !sessionId) return [];
      return actor.getUsers(sessionId);
    },
    enabled: !!sessionId && !isFetching,
    refetchInterval: 6e4
  });
}
function useLogs() {
  const { actor, isFetching } = useActor(createActor);
  const sessionId = useAuthStore((s) => s.sessionId);
  return useQuery({
    queryKey: ["admin-logs", sessionId],
    queryFn: async () => {
      if (!actor || !sessionId) return [];
      return actor.getLogs(sessionId, {});
    },
    enabled: !!sessionId && !isFetching,
    refetchInterval: 3e4
  });
}
function useActivity() {
  const { actor, isFetching } = useActor(createActor);
  const sessionId = useAuthStore((s) => s.sessionId);
  return useQuery({
    queryKey: ["activity-stream", sessionId],
    queryFn: async () => {
      if (!actor || !sessionId) return [];
      return actor.getActivityStream(sessionId, BigInt(50));
    },
    enabled: !!sessionId && !isFetching,
    refetchInterval: 5e3
  });
}
function useModules() {
  const { actor, isFetching } = useActor(createActor);
  const sessionId = useAuthStore((s) => s.sessionId);
  return useQuery({
    queryKey: ["module-states", sessionId],
    queryFn: async () => {
      if (!actor || !sessionId) return [];
      return actor.getModuleStates(sessionId);
    },
    enabled: !!sessionId && !isFetching,
    refetchInterval: 3e4
  });
}
function SectionLabel({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground tracking-widest uppercase mb-1", children });
}
function LoadingRow({ cols }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "td",
    {
      colSpan: cols,
      className: "px-4 py-8 text-center text-xs font-mono text-muted-foreground",
      "data-ocid": "admin.loading_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin inline mr-2" }),
        "LOADING..."
      ]
    }
  ) });
}
function EmptyRow({ cols, label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    "td",
    {
      colSpan: cols,
      className: "px-4 py-8 text-center text-xs font-mono text-muted-foreground",
      "data-ocid": "admin.empty_state",
      children: label
    }
  ) });
}
function TableHead({ cols }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted", children: cols.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "th",
    {
      className: "text-left px-4 py-2 text-xs font-mono text-muted-foreground tracking-widest",
      children: c
    },
    c
  )) }) });
}
function Modal({
  title,
  onClose,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center bg-background/80",
      "data-ocid": "admin.dialog",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md mx-4 rounded border border-border bg-card shadow-xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-3 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-mono tracking-widest text-foreground uppercase", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              "aria-label": "Close",
              className: "text-muted-foreground hover:text-foreground",
              "data-ocid": "admin.close_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
            }
          )
        ] }),
        children
      ] })
    }
  );
}
function UsersTab() {
  const { actor } = useActor(createActor);
  const sessionId = useAuthStore((s) => s.sessionId);
  const qc = useQueryClient();
  const { data: users = [], isLoading } = useUsers();
  const blank = {
    id: "",
    displayName: "",
    password: "",
    role: UserRole.Viewer,
    department: ""
  };
  const [form, setForm] = reactExports.useState(blank);
  const [editUser, setEditUser] = reactExports.useState(null);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const createUser = useMutation({
    mutationFn: async () => {
      if (!actor || !sessionId) throw new Error("Not authenticated");
      const ph = await hashPassword(form.password);
      return actor.createUser(sessionId, {
        id: form.id,
        displayName: form.displayName,
        role: form.role,
        passwordHash: ph,
        department: form.department ? form.department : void 0
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-users"] });
      setForm(blank);
    }
  });
  const updateUser = useMutation({
    mutationFn: async () => {
      if (!actor || !sessionId || !editUser)
        throw new Error("Not authenticated");
      return actor.updateUser(sessionId, editUser.id, {
        displayName: editUser.displayName,
        role: editUser.role,
        isActive: editUser.isActive,
        department: editUser.department ?? void 0
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-users"] });
      setEditUser(null);
    }
  });
  const deleteUser = useMutation({
    mutationFn: async (userId) => {
      if (!actor || !sessionId) throw new Error("Not authenticated");
      return actor.deleteUser(sessionId, userId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-users"] });
      setDeleteTarget(null);
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "admin.users_panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded border border-border bg-card overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm font-mono min-w-[560px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        TableHead,
        {
          cols: [
            "USERNAME",
            "DISPLAY NAME",
            "ROLE",
            "DEPARTMENT",
            "STATUS",
            "ACTIONS"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingRow, { cols: 6 }),
        !isLoading && users.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyRow, { cols: 6, label: "NO USERS FOUND" }),
        users.map((u, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border last:border-b-0 hover:bg-muted/40 transition-colors",
            "data-ocid": `admin.user.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: u.id }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-foreground", children: u.displayName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20", children: roleLabel(u.role) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: u.department ? departmentLabel(u.department) : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "text-xs px-2 py-0.5 rounded border",
                    u.isActive ? "text-green-400 border-green-500/30 bg-green-500/10" : "text-muted-foreground border-border bg-muted/30"
                  ),
                  children: u.isActive ? "ACTIVE" : "SUSPENDED"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setEditUser({ ...u }),
                    className: "text-xs font-mono px-2 py-1 rounded border border-border text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors",
                    "data-ocid": `admin.edit_button.${i + 1}`,
                    children: "EDIT"
                  }
                ),
                u.role !== UserRole.Admin && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setDeleteTarget(u),
                    className: "text-xs font-mono px-2 py-1 rounded border border-border text-muted-foreground hover:text-red-400 hover:border-red-500/50 transition-colors",
                    "data-ocid": `admin.delete_button.${i + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3 h-3" })
                  }
                )
              ] }) })
            ]
          },
          u.id
        ))
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded border border-border bg-card p-5",
        "data-ocid": "admin.add_user_panel",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-xs font-mono tracking-widest text-foreground uppercase mb-4 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3.5 h-3.5 text-primary" }),
            "ADD NEW USER"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: "Username" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  value: form.id,
                  onChange: (e) => set("id", e.target.value),
                  placeholder: "username",
                  className: inputCls,
                  "data-ocid": "admin.add_user.username_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: "Display Name" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  value: form.displayName,
                  onChange: (e) => set("displayName", e.target.value),
                  placeholder: "Full Name",
                  className: inputCls,
                  "data-ocid": "admin.add_user.display_name_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: "Password" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "password",
                  value: form.password,
                  onChange: (e) => set("password", e.target.value),
                  placeholder: "••••••••",
                  className: inputCls,
                  "data-ocid": "admin.add_user.password_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: "Role" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  value: form.role,
                  onChange: (e) => set("role", e.target.value),
                  className: selectCls,
                  "data-ocid": "admin.add_user.role_select",
                  children: ROLES.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: r, children: roleLabel(r) }, r))
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: "Department" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  value: form.department,
                  onChange: (e) => set("department", e.target.value),
                  className: selectCls,
                  "data-ocid": "admin.add_user.department_select",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "None" }),
                    DEPARTMENTS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: d, children: departmentLabel(d) }, d))
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              disabled: !form.id || !form.password || createUser.isPending,
              onClick: () => createUser.mutate(),
              className: "mt-4 flex items-center gap-2 px-4 py-2 rounded bg-primary text-primary-foreground text-xs font-mono tracking-widest hover:opacity-90 disabled:opacity-40 transition-opacity",
              "data-ocid": "admin.add_user.submit_button",
              children: [
                createUser.isPending && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3 h-3 animate-spin" }),
                "CREATE USER"
              ]
            }
          )
        ]
      }
    ),
    editUser && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Modal,
      {
        title: `Edit — ${editUser.id}`,
        onClose: () => setEditUser(null),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: "Display Name" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  value: editUser.displayName,
                  onChange: (e) => setEditUser({ ...editUser, displayName: e.target.value }),
                  className: inputCls,
                  "data-ocid": "admin.edit_user.display_name_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: "Role" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  value: editUser.role,
                  onChange: (e) => setEditUser({ ...editUser, role: e.target.value }),
                  className: selectCls,
                  "data-ocid": "admin.edit_user.role_select",
                  children: ROLES.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: r, children: roleLabel(r) }, r))
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: "Department" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  value: editUser.department ?? "",
                  onChange: (e) => setEditUser({
                    ...editUser,
                    department: e.target.value || void 0
                  }),
                  className: selectCls,
                  "data-ocid": "admin.edit_user.department_select",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "None" }),
                    DEPARTMENTS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: d, children: departmentLabel(d) }, d))
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: "Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setEditUser({ ...editUser, isActive: !editUser.isActive }),
                  className: cn(
                    "px-3 py-1 rounded border text-xs font-mono tracking-widest transition-colors",
                    editUser.isActive ? "border-green-500/40 text-green-400 bg-green-500/10" : "border-border text-muted-foreground"
                  ),
                  "data-ocid": "admin.edit_user.status_toggle",
                  children: editUser.isActive ? "ACTIVE" : "SUSPENDED"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3 border-t border-border flex justify-end gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setEditUser(null),
                className: "px-4 py-2 rounded border border-border text-xs font-mono text-muted-foreground hover:text-foreground tracking-widest transition-colors",
                "data-ocid": "admin.cancel_button",
                children: "CANCEL"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                disabled: updateUser.isPending,
                onClick: () => updateUser.mutate(),
                className: "flex items-center gap-2 px-4 py-2 rounded bg-primary text-primary-foreground text-xs font-mono tracking-widest hover:opacity-90 disabled:opacity-50 transition-opacity",
                "data-ocid": "admin.save_button",
                children: [
                  updateUser.isPending && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3 h-3 animate-spin" }),
                  "SAVE"
                ]
              }
            )
          ] })
        ]
      }
    ),
    deleteTarget && /* @__PURE__ */ jsxRuntimeExports.jsxs(Modal, { title: "Delete User?", onClose: () => setDeleteTarget(null), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-mono text-muted-foreground", children: [
        "Delete",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: deleteTarget.displayName }),
        " ",
        "(",
        deleteTarget.id,
        ")? This cannot be undone."
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3 border-t border-border flex justify-end gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setDeleteTarget(null),
            className: "px-4 py-2 rounded border border-border text-xs font-mono text-muted-foreground hover:text-foreground tracking-widest transition-colors",
            "data-ocid": "admin.cancel_button",
            children: "CANCEL"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            disabled: deleteUser.isPending,
            onClick: () => deleteUser.mutate(deleteTarget.id),
            className: "flex items-center gap-2 px-4 py-2 rounded bg-destructive text-destructive-foreground text-xs font-mono tracking-widest hover:opacity-90 disabled:opacity-50 transition-opacity",
            "data-ocid": "admin.confirm_button",
            children: [
              deleteUser.isPending && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3 h-3 animate-spin" }),
              "DELETE"
            ]
          }
        )
      ] })
    ] })
  ] });
}
function ModulesTab() {
  const { actor } = useActor(createActor);
  const sessionId = useAuthStore((s) => s.sessionId);
  const qc = useQueryClient();
  const { data: modules = [], isLoading } = useModules();
  const toggle = useMutation({
    mutationFn: async ({
      department,
      moduleName,
      enabled
    }) => {
      if (!actor || !sessionId) throw new Error("Not authenticated");
      return actor.toggleModule(sessionId, department, moduleName, !enabled);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["module-states"] })
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "admin.modules_panel", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded border border-border bg-card overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm font-mono min-w-[480px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      TableHead,
      {
        cols: [
          "MODULE NAME",
          "DEPARTMENT",
          "STATUS",
          "LAST UPDATED",
          "TOGGLE"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
      isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingRow, { cols: 5 }),
      !isLoading && modules.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyRow, { cols: 5, label: "NO MODULES REGISTERED" }),
      modules.map((mod, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          className: "border-b border-border last:border-b-0 hover:bg-muted/40 transition-colors",
          "data-ocid": `admin.module.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-foreground", children: mod.moduleName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: departmentLabel(mod.department) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "text-xs px-2 py-0.5 rounded border",
                  mod.enabled ? "text-green-400 border-green-500/30 bg-green-500/10" : "text-muted-foreground border-border bg-muted/30"
                ),
                children: mod.enabled ? "ACTIVE" : "INACTIVE"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground text-xs", children: formatRelativeTime(mod.updatedAt) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => toggle.mutate({
                  department: mod.department,
                  moduleName: mod.moduleName,
                  enabled: mod.enabled
                }),
                className: cn(
                  "text-xs font-mono px-3 py-1 rounded border tracking-widest transition-colors",
                  mod.enabled ? "border-red-500/40 text-red-400 hover:bg-red-500/10" : "border-green-500/40 text-green-400 hover:bg-green-500/10"
                ),
                "data-ocid": `admin.toggle_module.${i + 1}`,
                children: mod.enabled ? "DISABLE" : "ENABLE"
              }
            ) })
          ]
        },
        `${mod.department}-${mod.moduleName}`
      ))
    ] })
  ] }) }) });
}
function LogsTab() {
  const { data: logs = [], isLoading } = useLogs();
  const [filter, setFilter] = reactExports.useState("all");
  const filtered = filter === "all" ? logs : logs.filter((l) => l.logType === filter);
  const levelClass = (logType) => {
    if (logType === LogType.Error_) return "text-red-400";
    if (logType === LogType.Alert) return "text-amber-400";
    if (logType === LogType.System) return "text-primary";
    if (logType === LogType.Command) return "text-accent";
    return "text-muted-foreground";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-ocid": "admin.logs_panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: "Filter:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          value: filter,
          onChange: (e) => setFilter(e.target.value),
          className: "bg-background border border-input rounded px-3 py-1.5 text-xs font-mono text-foreground focus:outline-none focus:border-primary",
          "data-ocid": "admin.logs.filter_select",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: "All Types" }),
            Object.values(LogType).map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: t, children: t }, t))
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-muted-foreground", children: [
        filtered.length,
        " entries"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "rounded border border-border bg-card overflow-y-auto max-h-[520px]",
        "data-ocid": "admin.logs.list",
        children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-center py-10 text-xs font-mono text-muted-foreground",
            "data-ocid": "admin.logs.loading_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin mr-2" }),
              "LOADING LOGS..."
            ]
          }
        ) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "py-10 text-center text-xs font-mono text-muted-foreground",
            "data-ocid": "admin.logs.empty_state",
            children: "NO LOGS FOUND"
          }
        ) : filtered.map((log, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex gap-3 px-4 py-2.5 border-b border-border last:border-b-0 hover:bg-muted/40 transition-colors",
            "data-ocid": `admin.log.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground w-20 flex-shrink-0 tabular-nums", children: formatRelativeTime(log.timestamp) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "text-xs font-mono w-20 flex-shrink-0",
                    levelClass(log.logType)
                  ),
                  children: log.logType
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-foreground min-w-0 break-words", children: log.message })
            ]
          },
          String(log.id)
        ))
      }
    )
  ] });
}
function ActivityTab() {
  const { data: activity = [], isLoading } = useActivity();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "admin.activity_panel", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "rounded border border-border bg-card overflow-y-auto max-h-[560px]",
      "data-ocid": "admin.activity.list",
      children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-center py-10 text-xs font-mono text-muted-foreground",
          "data-ocid": "admin.activity.loading_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin mr-2" }),
            "LOADING ACTIVITY..."
          ]
        }
      ) : activity.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "py-10 text-center text-xs font-mono text-muted-foreground",
          "data-ocid": "admin.activity.empty_state",
          children: "NO RECENT ACTIVITY"
        }
      ) : activity.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-start gap-4 px-4 py-3 border-b border-border last:border-b-0 hover:bg-muted/40 transition-colors",
          "data-ocid": `admin.activity.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-primary w-16 flex-shrink-0 tabular-nums", children: formatRelativeTime(entry.timestamp) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground w-24 flex-shrink-0 truncate", children: entry.userId }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-foreground min-w-0 break-words", children: [
              entry.action,
              entry.details && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground ml-2", children: [
                "— ",
                entry.details
              ] })
            ] })
          ]
        },
        String(entry.id)
      ))
    }
  ) });
}
const TABS = [
  { id: "users", label: "Users", icon: Users },
  { id: "modules", label: "Modules", icon: ToggleLeft },
  { id: "logs", label: "Logs", icon: FileText },
  { id: "activity", label: "Activity", icon: Activity }
];
function AdminPortal() {
  const [tab, setTab] = reactExports.useState("users");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-full bg-background p-4 md:p-6", "data-ocid": "admin.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-lg font-display font-bold text-foreground tracking-widest uppercase flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5 text-primary" }),
        "Admin Control Portal"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground mt-1", children: "SARVATRA HIS — System Administration" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-1 mb-6 border-b border-border",
        "data-ocid": "admin.tabs",
        children: TABS.map(({ id, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setTab(id),
            className: cn(
              "flex items-center gap-2 px-4 py-2.5 text-sm font-mono tracking-wide border-b-2 -mb-px transition-colors",
              tab === id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
            ),
            "data-ocid": `admin.tab.${id}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4" }),
              label
            ]
          },
          id
        ))
      }
    ),
    tab === "users" && /* @__PURE__ */ jsxRuntimeExports.jsx(UsersTab, {}),
    tab === "modules" && /* @__PURE__ */ jsxRuntimeExports.jsx(ModulesTab, {}),
    tab === "logs" && /* @__PURE__ */ jsxRuntimeExports.jsx(LogsTab, {}),
    tab === "activity" && /* @__PURE__ */ jsxRuntimeExports.jsx(ActivityTab, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-10 text-center text-xs font-mono text-muted-foreground tracking-widest", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " DEVELOPED BY INVARA GROUP OF INDUSTRIES"
    ] })
  ] });
}
export {
  AdminPortal as default
};
